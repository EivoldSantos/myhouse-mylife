"use client";

import { SliderField } from "@/components/shared/SliderField";
import { formatCurrency } from "@/lib/format";
import type { SimulationInput } from "@/types/simulation";

interface WhatIfPanelProps {
  input: SimulationInput;
  onChange: (patch: Partial<SimulationInput>) => void;
}

export function WhatIfPanel({ input, onChange }: WhatIfPanelProps) {
  const maxDown = input.propertyValue * 0.2;

  return (
    <div className="rounded-xl border border-dashed border-[var(--caixa-blue)] bg-blue-50/50 p-4">
      <h3 className="font-semibold text-[var(--caixa-blue)]">
        Modo &quot;E se?&quot;
      </h3>
      <p className="mb-4 text-xs text-slate-600">
        Ajuste os valores abaixo e veja o impacto imediato na simulação.
      </p>
      <div className="space-y-4">
        <SliderField
          id="whatif-income"
          label="Renda familiar"
          min={1000}
          max={10000}
          step={100}
          value={input.monthlyIncome}
          onChange={(monthlyIncome) => onChange({ monthlyIncome })}
          formatValue={formatCurrency}
        />
        <SliderField
          id="whatif-down"
          label="Entrada"
          min={0}
          max={maxDown}
          step={1000}
          value={Math.min(input.downPayment, maxDown)}
          onChange={(downPayment) => onChange({ downPayment })}
          formatValue={formatCurrency}
        />
        <SliderField
          id="whatif-term"
          label="Prazo"
          min={120}
          max={420}
          step={12}
          value={input.termMonths}
          onChange={(termMonths) => onChange({ termMonths })}
          formatValue={(v) => `${v} meses`}
        />
      </div>
    </div>
  );
}
