"use client";

import { FieldLabel } from "@/components/shared/FieldLabel";
import { SliderField } from "@/components/shared/SliderField";
import { ToggleGroup } from "@/components/shared/ToggleGroup";
import { formatCurrency } from "@/lib/format";
import type { SimulationInput } from "@/types/simulation";

interface Step1ProfileProps {
  input: SimulationInput;
  onChange: (patch: Partial<SimulationInput>) => void;
}

export function Step1Profile({ input, onChange }: Step1ProfileProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Perfil familiar</h2>
        <p className="mt-1 text-sm text-slate-600">
          Conte-nos sobre sua família para verificarmos o enquadramento no
          programa.
        </p>
      </div>

      <SliderField
        id="income"
        label="Renda bruta familiar mensal"
        tooltip="Some o salário de todos que moram na casa, incluindo trabalho informal e autônomo."
        min={1000}
        max={10000}
        step={100}
        value={input.monthlyIncome}
        onChange={(v) => onChange({ monthlyIncome: v })}
        formatValue={formatCurrency}
      />

      <div>
        <FieldLabel tooltip="O estado civil pode influenciar a composição da renda familiar considerada.">
          Estado civil
        </FieldLabel>
        <ToggleGroup
          name="estado-civil"
          value={input.maritalStatus}
          onChange={(maritalStatus) => onChange({ maritalStatus })}
          options={[
            { value: "solteiro", label: "Solteiro(a)" },
            { value: "casado", label: "Casado(a)" },
            { value: "uniao_estavel", label: "União estável" },
          ]}
        />
      </div>

      <SliderField
        id="dependents"
        label="Número de dependentes"
        tooltip="Filhos ou pessoas que dependem financeiramente da família, até 10."
        min={0}
        max={10}
        step={1}
        value={input.dependents}
        onChange={(v) => onChange({ dependents: v })}
      />

      <div>
        <FieldLabel tooltip="A documentação exigida varia conforme sua situação profissional.">
          Situação profissional
        </FieldLabel>
        <select
          value={input.professionalSituation}
          onChange={(e) =>
            onChange({
              professionalSituation: e.target
                .value as SimulationInput["professionalSituation"],
            })
          }
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-[var(--caixa-blue)] focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          <option value="clt">CLT (carteira assinada)</option>
          <option value="autonomo">Autônomo</option>
          <option value="mei">MEI</option>
          <option value="servidor">Servidor público</option>
          <option value="desempregado">Desempregado(a)</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel tooltip="Para o MCMV, você não pode ter imóvel registrado em seu nome em nenhum lugar do Brasil.">
            Já possui imóvel?
          </FieldLabel>
          <ToggleGroup
            name="possui-imovel"
            value={input.ownsProperty ? "sim" : "nao"}
            onChange={(v) => onChange({ ownsProperty: v === "sim" })}
            options={[
              { value: "nao", label: "Não" },
              { value: "sim", label: "Sim" },
            ]}
          />
        </div>
        <div>
          <FieldLabel tooltip="Inclui subsídios de programas como Minha Casa Minha Vida anterior, Casa Verde e Amarela, etc.">
            Já recebeu benefício habitacional federal?
          </FieldLabel>
          <ToggleGroup
            name="beneficio-anterior"
            value={input.hadFederalHousingBenefit ? "sim" : "nao"}
            onChange={(v) =>
              onChange({ hadFederalHousingBenefit: v === "sim" })
            }
            options={[
              { value: "nao", label: "Não" },
              { value: "sim", label: "Sim" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
