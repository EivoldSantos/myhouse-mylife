import {
  BAND_LIMITS,
  FGTS_RATE_REDUCTION,
  NORTH_NORTHEAST_STATES,
  REGION_RATE_REDUCTION,
} from "./constants";

export type Faixa = 1 | 2 | 3;

export function getFaixa(monthlyIncome: number): Faixa | null {
  if (monthlyIncome <= 0) return null;
  if (monthlyIncome <= BAND_LIMITS[1].max) return 1;
  if (monthlyIncome <= BAND_LIMITS[2].max) return 2;
  if (monthlyIncome <= BAND_LIMITS[3].max) return 3;
  return null;
}

function interpolateRate(
  income: number,
  minIncome: number,
  maxIncome: number,
  rateMin: number,
  rateMax: number,
): number {
  if (income <= minIncome) return rateMin;
  if (income >= maxIncome) return rateMax;
  const ratio = (income - minIncome) / (maxIncome - minIncome);
  return rateMin + ratio * (rateMax - rateMin);
}

export interface RateOptions {
  usesFgts: boolean;
  state: string;
}

export function getInterestRate(
  monthlyIncome: number,
  options: RateOptions,
): { faixa: Faixa | null; rate: number } {
  const faixa = getFaixa(monthlyIncome);
  if (!faixa) return { faixa: null, rate: 0 };

  const band = BAND_LIMITS[faixa];
  let rate = interpolateRate(
    monthlyIncome,
    band.min,
    band.max,
    band.rateMin,
    band.rateMax,
  );

  if (options.usesFgts) {
    rate = Math.max(band.rateMin, rate - FGTS_RATE_REDUCTION);
  }

  if (NORTH_NORTHEAST_STATES.includes(options.state)) {
    rate = Math.max(band.rateMin, rate - REGION_RATE_REDUCTION);
  }

  return { faixa, rate };
}

export function getMaxPropertyValue(isCapitalOrMetro: boolean): number {
  return isCapitalOrMetro ? 350000 : 270000;
}
