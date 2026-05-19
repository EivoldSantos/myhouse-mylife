"use client";

import { FieldLabel } from "@/components/shared/FieldLabel";
import { SliderField } from "@/components/shared/SliderField";
import { ToggleGroup } from "@/components/shared/ToggleGroup";
import { BRAZILIAN_STATES } from "@/lib/mcmv/constants";
import { formatCurrency } from "@/lib/format";
import type { SimulationInput } from "@/types/simulation";

interface Step2PropertyProps {
  input: SimulationInput;
  onChange: (patch: Partial<SimulationInput>) => void;
}

export function Step2Property({ input, onChange }: Step2PropertyProps) {
  const maxProperty = input.isCapitalOrMetro ? 350000 : 270000;
  const maxDownPayment = Math.round(input.propertyValue * 0.2);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Imóvel desejado</h2>
        <p className="mt-1 text-sm text-slate-600">
          Informe onde e qual tipo de imóvel você pretende adquirir.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="state">Estado</FieldLabel>
          <select
            id="state"
            value={input.state}
            onChange={(e) => onChange({ state: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-[var(--caixa-blue)] focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            {BRAZILIAN_STATES.map((s) => (
              <option key={s.uf} value={s.uf}>
                {s.name} ({s.uf})
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel
            htmlFor="municipality"
            tooltip="Subsídios e limites podem variar conforme o município. Consulte a Caixa local."
          >
            Município
          </FieldLabel>
          <input
            id="municipality"
            type="text"
            value={input.municipality}
            onChange={(e) => onChange({ municipality: e.target.value })}
            placeholder="Ex.: São Paulo"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-[var(--caixa-blue)] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <input
          type="checkbox"
          checked={input.isCapitalOrMetro}
          onChange={(e) => onChange({ isCapitalOrMetro: e.target.checked })}
          className="mt-1 h-4 w-4 accent-[var(--caixa-blue)]"
        />
        <span className="text-sm text-slate-700">
          <strong>Imóvel em capital ou região metropolitana</strong>
          <br />
          O limite de valor sobe para R$ 350.000 (fora dessas áreas, o teto é R$
          270.000).
        </span>
      </label>

      <div>
        <FieldLabel>Tipo de imóvel</FieldLabel>
        <ToggleGroup
          name="tipo-imovel"
          value={input.propertyType}
          onChange={(propertyType) => onChange({ propertyType })}
          options={[
            { value: "novo", label: "Novo" },
            { value: "usado", label: "Usado" },
          ]}
        />
      </div>

      <SliderField
        id="propertyValue"
        label="Valor do imóvel"
        tooltip={`Faixa permitida: R$ 100 mil até R$ ${maxProperty.toLocaleString("pt-BR")} para sua região.`}
        min={100000}
        max={maxProperty}
        step={5000}
        value={Math.min(input.propertyValue, maxProperty)}
        onChange={(v) => {
          const down = Math.min(input.downPayment, v * 0.2);
          onChange({ propertyValue: v, downPayment: down });
        }}
        formatValue={formatCurrency}
      />

      <SliderField
        id="downPayment"
        label="Entrada disponível"
        tooltip="Recursos próprios que você pode dar de entrada, até 20% do valor do imóvel."
        min={0}
        max={maxDownPayment}
        step={1000}
        value={Math.min(input.downPayment, maxDownPayment)}
        onChange={(downPayment) => onChange({ downPayment })}
        formatValue={formatCurrency}
      />
    </div>
  );
}
