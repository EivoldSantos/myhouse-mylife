import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}

export function MetricCard({
  icon: Icon,
  label,
  value,
  subtext,
  highlight,
}: MetricCardProps) {
  return (
    <div
      className={`rounded-xl border bg-white p-4 shadow-sm ${
        highlight ? "border-[var(--caixa-blue)] ring-1 ring-blue-100" : "border-slate-100"
      }`}
    >
      <Icon className="mb-2 h-5 w-5 text-[var(--caixa-blue)]" />
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-slate-800">{value}</p>
      {subtext && <p className="mt-0.5 text-xs text-slate-500">{subtext}</p>}
    </div>
  );
}
