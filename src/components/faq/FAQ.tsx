"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { FAQ_ITEMS } from "@/lib/mcmv/faq";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-bold text-slate-800">
        Perguntas frequentes
      </h2>
      <div className="space-y-2">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between px-4 py-4 text-left text-sm font-medium text-slate-800 hover:bg-slate-50"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {item.question}
                <ChevronDown
                  className={clsx(
                    "h-5 w-5 shrink-0 text-[var(--caixa-blue)] transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-600">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
