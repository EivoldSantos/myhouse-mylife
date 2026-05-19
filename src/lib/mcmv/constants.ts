export const MAX_INCOME = 8000;
export const MIN_FINANCING = 80000;
export const MAX_PROPERTY_CAPITAL = 350000;
export const MAX_PROPERTY_OTHER = 270000;
export const MIN_PROPERTY_VALUE = 100000;

export const BAND_LIMITS = {
  1: { min: 0, max: 2640, subsidyMax: 55000, rateMin: 0.04, rateMax: 0.0475 },
  2: {
    min: 2640.01,
    max: 4400,
    subsidyMax: 29000,
    rateMin: 0.0475,
    rateMax: 0.06,
  },
  3: { min: 4400.01, max: 8000, subsidyMax: 0, rateMin: 0.0716, rateMax: 0.0816 },
} as const;

export const NORTH_NORTHEAST_STATES = [
  "AC",
  "AP",
  "AM",
  "PA",
  "RO",
  "RR",
  "TO",
  "AL",
  "BA",
  "CE",
  "MA",
  "PB",
  "PE",
  "PI",
  "RN",
  "SE",
];

export const BRAZILIAN_STATES = [
  { uf: "AC", name: "Acre" },
  { uf: "AL", name: "Alagoas" },
  { uf: "AP", name: "Amapá" },
  { uf: "AM", name: "Amazonas" },
  { uf: "BA", name: "Bahia" },
  { uf: "CE", name: "Ceará" },
  { uf: "DF", name: "Distrito Federal" },
  { uf: "ES", name: "Espírito Santo" },
  { uf: "GO", name: "Goiás" },
  { uf: "MA", name: "Maranhão" },
  { uf: "MT", name: "Mato Grosso" },
  { uf: "MS", name: "Mato Grosso do Sul" },
  { uf: "MG", name: "Minas Gerais" },
  { uf: "PA", name: "Pará" },
  { uf: "PB", name: "Paraíba" },
  { uf: "PR", name: "Paraná" },
  { uf: "PE", name: "Pernambuco" },
  { uf: "PI", name: "Piauí" },
  { uf: "RJ", name: "Rio de Janeiro" },
  { uf: "RN", name: "Rio Grande do Norte" },
  { uf: "RS", name: "Rio Grande do Sul" },
  { uf: "RO", name: "Rondônia" },
  { uf: "RR", name: "Roraima" },
  { uf: "SC", name: "Santa Catarina" },
  { uf: "SP", name: "São Paulo" },
  { uf: "SE", name: "Sergipe" },
  { uf: "TO", name: "Tocantins" },
];

export const FGTS_RATE_REDUCTION = 0.005;
export const REGION_RATE_REDUCTION = 0.0025;
export const MIP_MONTHLY_RATE = 0.00034;
export const DFI_MONTHLY_RATE = 0.0000021;
export const MAX_INSTALLMENT_RATIO = 0.3;
export const MAX_SUBSIDY_PROPERTY_RATIO = 0.2;
export const MAX_FGTS_FINANCING_RATIO = 0.8;
