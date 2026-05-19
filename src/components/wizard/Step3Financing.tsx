"use client";

import { FieldLabel } from "@/components/shared/FieldLabel";
import { SliderField } from "@/components/shared/SliderField";
import { ToggleGroup } from "@/components/shared/ToggleGroup";
import type { SimulationInput } from "@/types/simulation";
import clsx from "clsx";

interface Step3FinancingProps {
  input: SimulationInput;
  onChange: (patch: Partial<SimulationInput>) => void;
}

export function Step3Financing({ input, onChange }: Step3FinancingProps) {
  const years = Math.round(input.termMonths / 12);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Financiamento</h2>
        <p className="mt-1 text-sm text-slate-600">
          Escolha prazo, sistema de amortização e uso do FGTS.
        </p>
      </div>

      <SliderField
        id="term"
        label="Prazo desejado"
        tooltip="Quanto maior o prazo, menor a parcela — mas você paga mais juros no total."
        min={120}
        max={420}
        step={12}
        value={input.termMonths}
        onChange={(termMonths) => onChange({ termMonths })}
        formatValue={(v) => `${v} meses (${Math.round(v / 12)} anos)`}
      />

      <div>
        <FieldLabel tooltip="SAC: parcelas diminuem com o tempo. PRICE: parcela fixa do início ao fim.">
          Sistema de amortização
        </FieldLabel>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              {
                value: "SAC" as const,
                title: "SAC",
                desc: "Parcelas começam maiores e vão diminuindo. No total, você paga menos juros.",
              },
              {
                value: "PRICE" as const,
                title: "PRICE",
                desc: "Parcela fixa durante todo o financiamento. Facilita o planejamento mensal.",
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ amortizationSystem: opt.value })}
              className={clsx(
                "rounded-xl border p-4 text-left transition-all",
                input.amortizationSystem === opt.value
                  ? "border-[var(--caixa-blue)] bg-blue-50 ring-2 ring-blue-100"
                  : "border-slate-200 bg-white hover:border-[var(--caixa-blue)]",
              )}
            >
              <span className="font-semibold text-[var(--caixa-blue)]">
                {opt.title}
              </span>
              <p className="mt-1 text-xs text-slate-600">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <FieldLabel tooltip="Cotistas do FGTS podem ter taxa de juros reduzida e usar o saldo na compra.">
          Usar FGTS?
        </FieldLabel>
        <ToggleGroup
          name="usa-fgts"
          value={input.usesFgts ? "sim" : "nao"}
          onChange={(v) => onChange({ usesFgts: v === "sim" })}
          options={[
            { value: "nao", label: "Não" },
            { value: "sim", label: "Sim" },
          ]}
        />
      </div>

      {input.usesFgts && (
        <div>
          <FieldLabel htmlFor="fgts">Saldo estimado do FGTS</FieldLabel>
          <input
            id="fgts"
            type="number"
            min={0}
            value={input.fgtsBalance || ""}
            onChange={(e) =>
              onChange({ fgtsBalance: Number(e.target.value) || 0 })
            }
            placeholder="Ex.: 25000"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-[var(--caixa-blue)] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1 text-xs text-slate-500">
            Valor aproximado. Consulte o app FGTS ou a Caixa.
          </p>
        </div>
      )}

      <p className="rounded-lg bg-blue-50 px-4 py-3 text-xs text-slate-600">
        Prazo selecionado: <strong>{years} anos</strong> ({input.termMonths}{" "}
        parcelas).
      </p>
    </div>
  );
}
