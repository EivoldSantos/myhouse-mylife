import type { SimulationInput, SimulationResult } from "@/types/simulation";
import { getInterestRate, getMaxPropertyValue } from "./bands";
import { calculateSubsidy } from "./subsidy";
import {
  buildAmortizationSchedule,
  calculateFgtsUsed,
} from "./amortization";
import {
  checkHardEligibility,
  checkInstallmentAlert,
} from "./eligibility";
import { calculateCetApprox } from "./cet";
import { getDocumentChecklist } from "./documents";

export function runSimulation(input: SimulationInput): SimulationResult {
  const subsidyBlocked =
    input.ownsProperty || input.hadFederalHousingBenefit;

  const { faixa, rate: interestRateAnnual } = getInterestRate(
    input.monthlyIncome,
    { usesFgts: input.usesFgts, state: input.state },
  );

  const subsidyAmount = calculateSubsidy(
    input.monthlyIncome,
    faixa,
    input.propertyValue,
    subsidyBlocked,
  );

  const fgtsUsed = calculateFgtsUsed(
    input.usesFgts,
    input.fgtsBalance,
    input.propertyValue,
    input.downPayment,
    subsidyAmount,
  );

  const financedAmount = Math.max(
    0,
    input.propertyValue - input.downPayment - subsidyAmount - fgtsUsed,
  );

  const hardBlocks = checkHardEligibility(input, financedAmount);
  const eligible = hardBlocks.length === 0 && faixa !== null;

  const alerts: string[] = [];

  if (faixa === 1 || faixa === 2) {
    alerts.push(
      "O subsídio estimado depende da disponibilidade orçamentária e do enquadramento municipal. O valor final será definido pela Caixa.",
    );
  }

  let schedule =
    financedAmount > 0 && input.termMonths > 0
      ? buildAmortizationSchedule(
          financedAmount,
          input.termMonths,
          interestRateAnnual,
          input.amortizationSystem,
          input.propertyValue,
        )
      : [];

  const firstInstallment = schedule[0]?.installment ?? 0;
  const lastInstallment = schedule[schedule.length - 1]?.installment ?? 0;
  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0);
  const totalInsurance = schedule.reduce(
    (sum, row) => sum + row.mip + row.dfi,
    0,
  );
  const totalPaid =
    schedule.reduce((sum, row) => sum + row.installment, 0) + totalInsurance;

  const installmentAlert = checkInstallmentAlert(
    firstInstallment + (schedule[0]?.mip ?? 0) + (schedule[0]?.dfi ?? 0),
    input.monthlyIncome,
  );
  if (installmentAlert) alerts.push(installmentAlert);

  const cetApprox = calculateCetApprox(financedAmount, schedule);

  const installmentToIncomeRatio =
    input.monthlyIncome > 0
      ? (firstInstallment + (schedule[0]?.mip ?? 0) + (schedule[0]?.dfi ?? 0)) /
        input.monthlyIncome
      : 0;

  const subsidyPercent =
    input.propertyValue > 0 ? subsidyAmount / input.propertyValue : 0;

  return {
    eligible,
    ineligibilityReasons: hardBlocks,
    alerts,
    faixa,
    interestRateAnnual,
    subsidyAmount,
    subsidyPercent,
    fgtsUsed,
    downPayment: input.downPayment,
    financedAmount,
    firstInstallment,
    lastInstallment,
    totalPaid,
    totalInterest,
    totalInsurance,
    cetApprox,
    installmentToIncomeRatio,
    amortizationSchedule: schedule,
    composition: {
      subsidy: subsidyAmount,
      downPayment: input.downPayment + fgtsUsed,
      financed: financedAmount,
      interest: totalInterest,
    },
    documents: getDocumentChecklist(
      input.professionalSituation,
      input.usesFgts,
    ),
    maxPropertyValue: getMaxPropertyValue(input.isCapitalOrMetro),
  };
}
