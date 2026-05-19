export type MaritalStatus = "solteiro" | "casado" | "uniao_estavel";
export type ProfessionalSituation =
  | "clt"
  | "autonomo"
  | "mei"
  | "servidor"
  | "desempregado";
export type PropertyType = "novo" | "usado";
export type AmortizationSystem = "SAC" | "PRICE";

export interface SimulationInput {
  monthlyIncome: number;
  maritalStatus: MaritalStatus;
  dependents: number;
  professionalSituation: ProfessionalSituation;
  ownsProperty: boolean;
  hadFederalHousingBenefit: boolean;
  state: string;
  municipality: string;
  propertyType: PropertyType;
  propertyValue: number;
  downPayment: number;
  isCapitalOrMetro: boolean;
  termMonths: number;
  amortizationSystem: AmortizationSystem;
  usesFgts: boolean;
  fgtsBalance: number;
}

export interface AmortizationRow {
  month: number;
  installment: number;
  interest: number;
  principal: number;
  balance: number;
  mip: number;
  dfi: number;
}

export interface SimulationResult {
  eligible: boolean;
  ineligibilityReasons: string[];
  alerts: string[];
  faixa: 1 | 2 | 3 | null;
  interestRateAnnual: number;
  subsidyAmount: number;
  subsidyPercent: number;
  fgtsUsed: number;
  downPayment: number;
  financedAmount: number;
  firstInstallment: number;
  lastInstallment: number;
  totalPaid: number;
  totalInterest: number;
  totalInsurance: number;
  cetApprox: number;
  installmentToIncomeRatio: number;
  amortizationSchedule: AmortizationRow[];
  composition: {
    subsidy: number;
    downPayment: number;
    financed: number;
    interest: number;
  };
  documents: string[];
  maxPropertyValue: number;
}

export const defaultSimulationInput: SimulationInput = {
  monthlyIncome: 3500,
  maritalStatus: "solteiro",
  dependents: 0,
  professionalSituation: "clt",
  ownsProperty: false,
  hadFederalHousingBenefit: false,
  state: "SP",
  municipality: "",
  propertyType: "novo",
  propertyValue: 200000,
  downPayment: 20000,
  isCapitalOrMetro: true,
  termMonths: 360,
  amortizationSystem: "SAC",
  usesFgts: false,
  fgtsBalance: 0,
};
