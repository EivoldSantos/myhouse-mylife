import { CheckCircle2, XCircle } from "lucide-react";
import type { SimulationResult } from "@/types/simulation";

export function EligibilityBanner({ result }: { result: SimulationResult }) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        result.eligible
          ? "border-green-200 bg-green-50"
          : "border-red-200 bg-red-50"
      }`}
    >
      <div className="flex items-start gap-3">
        {result.eligible ? (
          <CheckCircle2 className="h-8 w-8 shrink-0 text-green-600" />
        ) : (
          <XCircle className="h-8 w-8 shrink-0 text-red-600" />
        )}
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            {result.eligible
              ? "Você atende aos critérios básicos do MCMV"
              : "Não elegível no momento"}
          </h3>
          {!result.eligible && result.ineligibilityReasons.length > 0 && (
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
              {result.ineligibilityReasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          )}
          {result.eligible && (
            <p className="mt-1 text-sm text-slate-600">
              Esta é uma pré-análise. A Caixa fará a validação definitiva na
              proposta de financiamento.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
