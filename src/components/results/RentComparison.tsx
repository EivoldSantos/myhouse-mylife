"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import type { SimulationResult } from "@/types/simulation";

interface RentComparisonProps {
  result: SimulationResult;
  defaultRent: number;
  termMonths: number;
}

export function RentComparison({
  result,
  defaultRent,
  termMonths,
}: RentComparisonProps) {
  const [rent, setRent] = useState(defaultRent);
  const totalRent = rent * termMonths;
  const propertyEquity = result.composition.downPayment + result.financedAmount;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800">Comparar com aluguel</h3>
      <p className="mt-1 mb-4 text-xs text-slate-600">
        Veja o custo de continuar alugando versus financiar e construir
        patrimônio.
      </p>
      <label className="block text-sm text-slate-700">
        Aluguel mensal atual (R$)
        <input
          type="number"
          min={0}
          value={rent || ""}
          onChange={(e) => setRent(Number(e.target.value) || 0)}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Total em aluguel ({termMonths} meses)</p>
          <p className="text-lg font-bold text-slate-800">
            {formatCurrency(totalRent)}
          </p>
          <p className="text-xs text-slate-500">Sem patrimônio ao final</p>
        </div>
        <div className="rounded-lg bg-green-50 p-3">
          <p className="text-xs text-slate-500">Total no financiamento</p>
          <p className="text-lg font-bold text-slate-800">
            {formatCurrency(result.totalPaid)}
          </p>
          <p className="text-xs text-green-700">
            Patrimônio estimado: {formatCurrency(propertyEquity)}
          </p>
        </div>
      </div>
    </div>
  );
}
