import { DFI_MONTHLY_RATE, MIP_MONTHLY_RATE } from "./constants";

export function calculateMip(balance: number): number {
  return balance * MIP_MONTHLY_RATE;
}

export function calculateDfi(propertyValue: number): number {
  return propertyValue * DFI_MONTHLY_RATE;
}
