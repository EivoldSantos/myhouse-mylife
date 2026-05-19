import { describe, it, expect } from "vitest";
import { runSimulation } from "../simulate";
import { defaultSimulationInput } from "@/types/simulation";

describe("runSimulation", () => {
  it("classifica faixa 1 com subsídio alto para renda baixa", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      monthlyIncome: 800,
      propertyValue: 180000,
      downPayment: 10000,
    });
    expect(result.faixa).toBe(1);
    expect(result.subsidyAmount).toBeGreaterThan(35000);
  });

  it("marca inelegível para renda acima de R$ 8.000", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      monthlyIncome: 9000,
    });
    expect(result.eligible).toBe(false);
    expect(result.ineligibilityReasons.some((r) => r.includes("8.000"))).toBe(
      true,
    );
  });

  it("SAC tem primeira parcela maior que a última", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      amortizationSystem: "SAC",
      monthlyIncome: 4000,
      propertyValue: 220000,
      downPayment: 15000,
    });
    expect(result.firstInstallment).toBeGreaterThan(result.lastInstallment);
  });

  it("PRICE mantém parcelas praticamente constantes", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      amortizationSystem: "PRICE",
      monthlyIncome: 4000,
      propertyValue: 220000,
      downPayment: 15000,
    });
    const diff = Math.abs(result.firstInstallment - result.lastInstallment);
    expect(diff).toBeLessThan(1);
  });

  it("gera alerta quando parcela ultrapassa 30% da renda", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      monthlyIncome: 2500,
      propertyValue: 300000,
      downPayment: 0,
      termMonths: 120,
    });
    expect(
      result.alerts.some((a) => a.includes("30%") || a.includes("renda")),
    ).toBe(true);
  });

  it("bloqueia quem já possui imóvel", () => {
    const result = runSimulation({
      ...defaultSimulationInput,
      ownsProperty: true,
    });
    expect(result.eligible).toBe(false);
    expect(result.subsidyAmount).toBe(0);
  });
});
