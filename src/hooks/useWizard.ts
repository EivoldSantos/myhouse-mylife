"use client";

import { useCallback, useState } from "react";
import {
  defaultSimulationInput,
  type SimulationInput,
} from "@/types/simulation";

const TOTAL_STEPS = 4;

export function useWizard() {
  const [step, setStep] = useState(1);
  const [input, setInput] = useState<SimulationInput>(defaultSimulationInput);

  const updateInput = useCallback(
    (patch: Partial<SimulationInput>) => {
      setInput((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const nextStep = useCallback(() => {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }, []);

  const prevStep = useCallback(() => {
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const goToStep = useCallback((target: number) => {
    setStep(Math.max(1, Math.min(target, TOTAL_STEPS)));
  }, []);

  const progress = (step / TOTAL_STEPS) * 100;

  return {
    step,
    totalSteps: TOTAL_STEPS,
    input,
    updateInput,
    nextStep,
    prevStep,
    goToStep,
    progress,
  };
}

export function validateStep(step: number, input: SimulationInput): string[] {
  const errors: string[] = [];

  if (step === 1) {
    if (input.monthlyIncome <= 0) errors.push("Informe a renda familiar mensal.");
  }

  if (step === 2) {
    if (!input.state) errors.push("Selecione o estado.");
    if (input.propertyValue < 100000)
      errors.push("O valor mínimo do imóvel é R$ 100.000.");
    const maxVal = input.isCapitalOrMetro ? 350000 : 270000;
    if (input.propertyValue > maxVal)
      errors.push(`O valor máximo para sua região é ${maxVal.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}.`);
    const maxDown = input.propertyValue * 0.2;
    if (input.downPayment > maxDown)
      errors.push("A entrada não pode ultrapassar 20% do valor do imóvel.");
  }

  if (step === 3) {
    if (input.termMonths < 120 || input.termMonths > 420)
      errors.push("O prazo deve estar entre 120 e 420 meses.");
    if (input.usesFgts && input.fgtsBalance <= 0)
      errors.push("Informe o saldo estimado do FGTS.");
  }

  return errors;
}
