"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/format";
import type { SimulationResult } from "@/types/simulation";

export function BalanceChart({ result }: { result: SimulationResult }) {
  const data = result.amortizationSchedule
    .filter(
      (_, i) =>
        i % Math.max(1, Math.floor(result.amortizationSchedule.length / 24)) ===
          0 || i === result.amortizationSchedule.length - 1,
    )
    .map((row) => ({
      mes: row.month,
      saldo: row.balance,
    }));

  if (data.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-800">
        Evolução do saldo devedor
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
          <YAxis
            tick={{ fontSize: 11 }}
            tickFormatter={(v) =>
              `${(Number(v) / 1000).toFixed(0)}k`
            }
          />
          <Tooltip formatter={(v) => formatCurrency(Number(v))} />
          <Line
            type="monotone"
            dataKey="saldo"
            stroke="#005CA9"
            strokeWidth={2}
            dot={false}
            name="Saldo devedor"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
