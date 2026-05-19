"use client";

import { FieldLabel } from "./FieldLabel";

interface SliderFieldProps {
  id: string;
  label: string;
  tooltip?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  suffix?: string;
}

export function SliderField({
  id,
  label,
  tooltip,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue,
  suffix,
}: SliderFieldProps) {
  const display = formatValue
    ? formatValue(value)
    : suffix
      ? `${value}${suffix}`
      : String(value);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <FieldLabel htmlFor={id} tooltip={tooltip}>
          {label}
        </FieldLabel>
        <span className="text-sm font-semibold text-[var(--caixa-blue)]">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer accent-[var(--caixa-blue)]"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>{formatValue ? formatValue(min) : min}</span>
        <span>{formatValue ? formatValue(max) : max}</span>
      </div>
    </div>
  );
}
