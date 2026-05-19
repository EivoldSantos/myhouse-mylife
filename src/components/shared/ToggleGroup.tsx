"use client";

import clsx from "clsx";

interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

interface ToggleGroupProps<T extends string> {
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  name: string;
}

export function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  name,
}: ToggleGroupProps<T>) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="radiogroup"
      aria-label={name}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={clsx(
            "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
            value === opt.value
              ? "border-[var(--caixa-blue)] bg-[var(--caixa-blue)] text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-[var(--caixa-blue)]",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
