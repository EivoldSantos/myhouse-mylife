"use client";

import { useState } from "react";
import { Home, Save } from "lucide-react";
import { ProgressBar } from "./ProgressBar";
import { Step1Profile } from "./Step1Profile";
import { Step2Property } from "./Step2Property";
import { Step3Financing } from "./Step3Financing";
import { Step4Results } from "@/components/results/Step4Results";
import { FAQ } from "@/components/faq/FAQ";
import { Footer } from "@/components/layout/Footer";
import { useWizard, validateStep } from "@/hooks/useWizard";
import { useSimulation } from "@/hooks/useSimulation";
import { useSavedScenarios } from "@/hooks/useSavedScenarios";

export function SimulatorWizard() {
  const {
    step,
    totalSteps,
    input,
    updateInput,
    nextStep,
    prevStep,
    progress,
  } = useWizard();
  const result = useSimulation(input);
  const { scenarios, saveScenario, removeScenario } = useSavedScenarios();
  const [errors, setErrors] = useState<string[]>([]);
  const [saveName, setSaveName] = useState("");

  const handleNext = () => {
    const validationErrors = validateStep(step, input);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);
    nextStep();
  };

  const handleSave = () => {
    const name =
      saveName.trim() ||
      `Simulação ${new Date().toLocaleDateString("pt-BR")}`;
    saveScenario(name, input);
    setSaveName("");
  };

  return (
    <div className="flex min-h-full flex-col">
      <header className="bg-gradient-to-r from-[var(--caixa-blue)] to-[var(--caixa-green)] px-4 py-8 text-white shadow-md">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Home className="h-10 w-10" />
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Simulador Minha Casa, Minha Vida
            </h1>
            <p className="text-sm text-blue-100">
              Educação financeira e simulação habitacional
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <ProgressBar step={step} totalSteps={totalSteps} progress={progress} />

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
          {step === 1 && (
            <Step1Profile input={input} onChange={updateInput} />
          )}
          {step === 2 && (
            <Step2Property input={input} onChange={updateInput} />
          )}
          {step === 3 && (
            <Step3Financing input={input} onChange={updateInput} />
          )}
          {step === 4 && (
            <Step4Results
              input={input}
              result={result}
              onChange={updateInput}
            />
          )}

          {errors.length > 0 && (
            <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              <ul className="list-inside list-disc">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setErrors([]);
                  prevStep();
                }}
                className="rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Voltar
              </button>
            )}
            {step < totalSteps && (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[var(--caixa-blue)] px-6 py-2.5 text-sm font-medium text-white hover:opacity-90"
              >
                Continuar
              </button>
            )}
            {step === totalSteps && (
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  placeholder="Nome do cenário (opcional)"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--caixa-green)] px-4 py-2.5 text-sm font-medium text-white"
                >
                  <Save className="h-4 w-4" />
                  Salvar cenário
                </button>
              </div>
            )}
          </div>
        </div>

        {scenarios.length > 0 && (
          <div className="mt-6 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <h3 className="mb-2 font-semibold text-slate-800">
              Cenários salvos
            </h3>
            <ul className="space-y-2">
              {scenarios.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between text-sm"
                >
                  <button
                    type="button"
                    className="text-[var(--caixa-blue)] hover:underline"
                    onClick={() => updateInput(s.input)}
                  >
                    {s.name}
                  </button>
                  <button
                    type="button"
                    className="text-red-500 text-xs"
                    onClick={() => removeScenario(s.id)}
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === totalSteps && <FAQ />}
      </main>

      <Footer />
    </div>
  );
}
