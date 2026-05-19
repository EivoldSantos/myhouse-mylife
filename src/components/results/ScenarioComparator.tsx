"use client";

import { runSimulation } from "@/lib/mcmv/simulate";
import {
  formatCurrency,
  formatCurrencyDetailed,
  formatPercent,
} from "@/lib/format";
import type {
  AmortizationSystem,
  SimulationInput,
  SimulationResult,
} from "@/types/simulation";

interface ScenarioComparatorProps {
  input: SimulationInput;
  current: SimulationResult;
}

function buildScenarios(input: SimulationInput) {
  const extraDown = Math.min(
    input.propertyValue * 0.2,
    input.downPayment + input.propertyValue * 0.05,
  );
  const altTerm = Math.min(420, input.termMonths + 60);
  const altSystem: AmortizationSystem =
    input.amortizationSystem === "SAC" ? "PRICE" : "SAC";

  return [
    { label: "Sua simulação", input },
    {
      label: "Mais entrada (+5%)",
      input: { ...input, downPayment: extraDown },
    },
    {
      label:
        altTerm !== input.termMonths
          ? "Prazo +5 anos"
          : `Sistema ${altSystem}`,
      input:
        altTerm !== input.termMonths
          ? { ...input, termMonths: altTerm }
          : { ...input, amortizationSystem: altSystem },
    },
  ];
}

export function ScenarioComparator({
  input,
  current,
}: ScenarioComparatorProps) {
  const scenarios = buildScenarios(input).map((s) => ({
    ...s,
    result: runSimulation(s.input),
  }));

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-800">
        Comparador de cenários
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-slate-500">
              <th className="pb-2 pr-4 font-medium">Cenário</th>
              <th className="pb-2 pr-4 font-medium">1ª parcela</th>
              <th className="pb-2 pr-4 font-medium">Total juros</th>
              <th className="pb-2 pr-4 font-medium">CET aprox.</th>
              <th className="pb-2 font-medium">% da renda</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((s) => (
              <tr
                key={s.label}
                className={`border-b border-slate-50 ${
                  s.result === current ? "" : ""
                }`}
              >
                <td className="py-3 pr-4 font-medium text-slate-800">
                  {s.label}
                </td>
                <td className="py-3 pr-4">
                  {formatCurrencyDetailed(s.result.firstInstallment)}
                </td>
                <td className="py-3 pr-4">
                  {formatCurrency(s.result.totalInterest)}
                </td>
                <td className="py-3 pr-4">
                  {s.result.cetApprox.toFixed(2)}% a.a.
                </td>
                <td className="py-3">
                  {formatPercent(s.result.installmentToIncomeRatio, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
