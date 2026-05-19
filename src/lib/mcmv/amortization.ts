import type { AmortizationRow, AmortizationSystem } from "@/types/simulation";
import { calculateDfi, calculateMip } from "./insurance";

export function annualToMonthlyRate(annualRate: number): number {
  return Math.pow(1 + annualRate, 1 / 12) - 1;
}

export function buildAmortizationSchedule(
  principal: number,
  termMonths: number,
  annualRate: number,
  system: AmortizationSystem,
  propertyValue: number,
): AmortizationRow[] {
  const monthlyRate = annualToMonthlyRate(annualRate);
  const schedule: AmortizationRow[] = [];
  let balance = principal;

  if (system === "PRICE") {
    const factor = Math.pow(1 + monthlyRate, termMonths);
    const installment =
      monthlyRate === 0
        ? principal / termMonths
        : (principal * monthlyRate * factor) / (factor - 1);

    for (let month = 1; month <= termMonths; month++) {
      const interest = balance * monthlyRate;
      const principalPaid = installment - interest;
      balance = Math.max(0, balance - principalPaid);
      const mip = calculateMip(balance + principalPaid);
      const dfi = calculateDfi(propertyValue);

      schedule.push({
        month,
        installment,
        interest,
        principal: principalPaid,
        balance,
        mip,
        dfi,
      });
    }
  } else {
    const constantAmortization = principal / termMonths;

    for (let month = 1; month <= termMonths; month++) {
      const interest = balance * monthlyRate;
      const installment = constantAmortization + interest;
      balance = Math.max(0, balance - constantAmortization);
      const mip = calculateMip(balance + constantAmortization);
      const dfi = calculateDfi(propertyValue);

      schedule.push({
        month,
        installment,
        interest,
        principal: constantAmortization,
        balance,
        mip,
        dfi,
      });
    }
  }

  return schedule;
}

export function calculateFgtsUsed(
  usesFgts: boolean,
  fgtsBalance: number,
  propertyValue: number,
  downPayment: number,
  subsidy: number,
): number {
  if (!usesFgts || fgtsBalance <= 0) return 0;
  const baseBeforeFgts = propertyValue - downPayment - subsidy;
  const maxFgts = baseBeforeFgts * 0.8;
  return Math.min(fgtsBalance, Math.max(0, maxFgts));
}
