"use client";

import {
  AlertTriangle,
  BadgePercent,
  Calendar,
  FileText,
  Landmark,
  PiggyBank,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { EligibilityBanner } from "./EligibilityBanner";
import { MetricCard } from "./MetricCard";
import { CompositionChart } from "./CompositionChart";
import { BalanceChart } from "./BalanceChart";
import { ScenarioComparator } from "./ScenarioComparator";
import { WhatIfPanel } from "./WhatIfPanel";
import { RentComparison } from "./RentComparison";
import {
  formatCurrency,
  formatCurrencyDetailed,
  formatPercent,
} from "@/lib/format";
import type { SimulationInput, SimulationResult } from "@/types/simulation";

interface Step4ResultsProps {
  input: SimulationInput;
  result: SimulationResult;
  onChange: (patch: Partial<SimulationInput>) => void;
}

export function Step4Results({ input, result, onChange }: Step4ResultsProps) {
  const faixaLabel = result.faixa
    ? `Faixa ${result.faixa}`
    : "Fora das faixas";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Resultado da simulação
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Confira os valores estimados e compare cenários.
        </p>
      </div>

      <EligibilityBanner result={result} />

      {result.alerts.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-amber-800">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-semibold">Alertas</span>
          </div>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-amber-900">
            {result.alerts.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-[var(--caixa-blue)] px-4 py-1 text-sm font-semibold text-white">
          {faixaLabel}
        </span>
        <span className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
          Taxa: {(result.interestRateAnnual * 100).toFixed(2)}% a.a.
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          icon={PiggyBank}
          label="Subsídio estimado"
          value={formatCurrency(result.subsidyAmount)}
          subtext={`${formatPercent(result.subsidyPercent, 1)} do imóvel`}
        />
        <MetricCard
          icon={Wallet}
          label="Valor financiado"
          value={formatCurrency(result.financedAmount)}
          highlight
        />
        <MetricCard
          icon={Landmark}
          label="CET aproximado"
          value={`${result.cetApprox.toFixed(2)}% a.a.`}
          subtext="Inclui juros + seguros estimados"
        />
        <MetricCard
          icon={Calendar}
          label="Primeira parcela"
          value={formatCurrencyDetailed(result.firstInstallment)}
          subtext={`Última: ${formatCurrencyDetailed(result.lastInstallment)}`}
        />
        <MetricCard
          icon={TrendingDown}
          label="Total de juros"
          value={formatCurrency(result.totalInterest)}
        />
        <MetricCard
          icon={BadgePercent}
          label="Total pago"
          value={formatCurrency(result.totalPaid)}
          subtext={`${formatPercent(result.installmentToIncomeRatio, 0)} da renda na 1ª parcela`}
        />
      </div>

      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700">
        <strong>Valor financiado</strong> = Preço do imóvel − entrada − subsídio
        − FGTS
        <br />
        {formatCurrency(input.propertyValue)} −{" "}
        {formatCurrency(input.downPayment)} −{" "}
        {formatCurrency(result.subsidyAmount)} −{" "}
        {formatCurrency(result.fgtsUsed)} ={" "}
        <strong>{formatCurrency(result.financedAmount)}</strong>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CompositionChart result={result} />
        <BalanceChart result={result} />
      </div>

      <WhatIfPanel input={input} onChange={onChange} />
      <ScenarioComparator input={input} current={result} />
      <RentComparison
        result={result}
        defaultRent={Math.round(input.monthlyIncome * 0.25)}
        termMonths={input.termMonths}
      />

      <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <FileText className="h-5 w-5 text-[var(--caixa-blue)]" />
          <h3 className="font-semibold text-slate-800">
            Checklist de documentos
          </h3>
        </div>
        <ul className="space-y-2">
          {result.documents.map((doc) => (
            <li key={doc} className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-0.5 text-green-600">✓</span>
              {doc}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
