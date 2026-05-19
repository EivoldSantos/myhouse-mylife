"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { formatCurrency } from "@/lib/format";
import type { SimulationResult } from "@/types/simulation";

const COLORS = ["#22c55e", "#005CA9", "#0066B3", "#f59e0b"];

export function CompositionChart({ result }: { result: SimulationResult }) {
  const data = [
    { name: "Subsídio", value: result.composition.subsidy },
    { name: "Entrada + FGTS", value: result.composition.downPayment },
    { name: "Financiado", value: result.composition.financed },
    { name: "Juros (est.)", value: result.composition.interest },
  ].filter((d) => d.value > 0);

  if (data.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-800">
        Composição do valor total
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatCurrency(Number(v))} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
