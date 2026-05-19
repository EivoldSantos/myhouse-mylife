import {
  MAX_INCOME,
  MIN_FINANCING,
  MAX_INSTALLMENT_RATIO,
} from "./constants";
import { getMaxPropertyValue } from "./bands";
import type { SimulationInput } from "@/types/simulation";

export interface EligibilityCheck {
  hardBlocks: string[];
  alerts: string[];
}

export function checkHardEligibility(
  input: SimulationInput,
  financedAmount: number,
): string[] {
  const reasons: string[] = [];

  if (input.ownsProperty) {
    reasons.push(
      "Você já possui imóvel registrado em seu nome. O MCMV exige que o beneficiário não tenha imóvel próprio em nenhum município do Brasil.",
    );
  }

  if (input.hadFederalHousingBenefit) {
    reasons.push(
      "Você já recebeu benefício habitacional de programa federal anterior. Não é possível acumular esse benefício.",
    );
  }

  if (input.monthlyIncome > MAX_INCOME) {
    reasons.push(
      `A renda familiar bruta (R$ ${input.monthlyIncome.toLocaleString("pt-BR")}) ultrapassa o limite de R$ 8.000/mês do programa.`,
    );
  }

  if (input.monthlyIncome <= 0) {
    reasons.push("Informe uma renda familiar mensal válida.");
  }

  const maxProperty = getMaxPropertyValue(input.isCapitalOrMetro);
  if (input.propertyValue > maxProperty) {
    reasons.push(
      `O valor do imóvel (R$ ${input.propertyValue.toLocaleString("pt-BR")}) excede o limite de R$ ${maxProperty.toLocaleString("pt-BR")} para ${input.isCapitalOrMetro ? "capitais e regiões metropolitanas" : "demais localidades"}.`,
    );
  }

  if (financedAmount > 0 && financedAmount < MIN_FINANCING) {
    reasons.push(
      `O valor financiado (R$ ${Math.round(financedAmount).toLocaleString("pt-BR")}) é inferior ao mínimo de R$ 80.000 exigido pelo programa.`,
    );
  }

  if (financedAmount <= 0) {
    reasons.push(
      "O valor a financiar é zero ou negativo. Aumente o prazo, reduza a entrada ou escolha um imóvel de valor compatível.",
    );
  }

  return reasons;
}

export function checkInstallmentAlert(
  firstInstallment: number,
  monthlyIncome: number,
): string | null {
  if (monthlyIncome <= 0) return null;
  const ratio = firstInstallment / monthlyIncome;
  if (ratio > MAX_INSTALLMENT_RATIO) {
    const pct = (ratio * 100).toFixed(0);
    return `A primeira parcela representa ${pct}% da renda — acima do recomendado de 30%. Considere aumentar a entrada ou alongar o prazo.`;
  }
  return null;
}
