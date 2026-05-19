"use client";

import { useMemo } from "react";
import { runSimulation } from "@/lib/mcmv/simulate";
import type { SimulationInput, SimulationResult } from "@/types/simulation";

export function useSimulation(input: SimulationInput): SimulationResult {
  return useMemo(() => runSimulation(input), [input]);
}
