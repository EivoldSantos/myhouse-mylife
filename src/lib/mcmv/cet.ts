import type { AmortizationRow } from "@/types/simulation";

export function calculateCetApprox(
  financedAmount: number,
  schedule: AmortizationRow[],
): number {
  if (financedAmount <= 0 || schedule.length === 0) return 0;

  const cashFlows = schedule.map(
    (row) => -(row.installment + row.mip + row.dfi),
  );

  let low = 0;
  let high = 0.05;
  const npvAt = (monthlyRate: number) => {
    let npv = -financedAmount;
    for (let i = 0; i < cashFlows.length; i++) {
      npv += cashFlows[i] / Math.pow(1 + monthlyRate, i + 1);
    }
    return npv;
  };

  while (npvAt(high) > 0 && high < 0.05) {
    high *= 2;
  }

  for (let iter = 0; iter < 80; iter++) {
    const mid = (low + high) / 2;
    if (npvAt(mid) > 0) low = mid;
    else high = mid;
  }

  const monthlyRate = (low + high) / 2;
  return (Math.pow(1 + monthlyRate, 12) - 1) * 100;
}
