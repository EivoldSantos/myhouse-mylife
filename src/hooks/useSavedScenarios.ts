"use client";

import { useCallback, useEffect, useState } from "react";
import type { SimulationInput } from "@/types/simulation";

const STORAGE_KEY = "mcmv-scenarios";

export interface SavedScenario {
  id: string;
  name: string;
  savedAt: string;
  input: SimulationInput;
}

export function useSavedScenarios() {
  const [scenarios, setScenarios] = useState<SavedScenario[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setScenarios(JSON.parse(raw));
    } catch {
      setScenarios([]);
    }
  }, []);

  const persist = useCallback((list: SavedScenario[]) => {
    setScenarios(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, []);

  const saveScenario = useCallback(
    (name: string, input: SimulationInput) => {
      const entry: SavedScenario = {
        id: crypto.randomUUID(),
        name,
        savedAt: new Date().toISOString(),
        input,
      };
      persist([entry, ...scenarios]);
      return entry;
    },
    [scenarios, persist],
  );

  const removeScenario = useCallback(
    (id: string) => {
      persist(scenarios.filter((s) => s.id !== id));
    },
    [scenarios, persist],
  );

  return { scenarios, saveScenario, removeScenario };
}
