import { BAND_LIMITS, MAX_SUBSIDY_PROPERTY_RATIO } from "./constants";
import type { Faixa } from "./bands";

export function calculateSubsidy(
  monthlyIncome: number,
  faixa: Faixa | null,
  propertyValue: number,
  blocked: boolean,
): number {
  if (blocked || !faixa || faixa === 3) return 0;

  const band = BAND_LIMITS[faixa];
  const range = band.max - band.min;
  const factor = range > 0 ? (band.max - monthlyIncome) / range : 0;
  const clampedFactor = Math.max(0, Math.min(1, factor));
  const rawSubsidy = band.subsidyMax * clampedFactor;
  const propertyCap = propertyValue * MAX_SUBSIDY_PROPERTY_RATIO;

  return Math.min(rawSubsidy, propertyCap);
}
