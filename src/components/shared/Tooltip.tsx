"use client";

import { HelpCircle } from "lucide-react";
import { useId, useState } from "react";

interface TooltipProps {
  content: string;
  label?: string;
}

export function Tooltip({ content, label = "Ajuda" }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={label}
        aria-describedby={open ? id : undefined}
        className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--caixa-blue)] hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-[var(--caixa-blue)]"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <HelpCircle className="h-4 w-4" />
      </button>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute left-1/2 top-full z-50 mt-2 w-64 -translate-x-1/2 rounded-lg bg-slate-800 px-3 py-2 text-xs leading-relaxed text-white shadow-lg"
        >
          {content}
        </span>
      )}
    </span>
  );
}
