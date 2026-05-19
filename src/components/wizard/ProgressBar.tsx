interface ProgressBarProps {
  step: number;
  totalSteps: number;
  progress: number;
}

const STEP_LABELS = [
  "Perfil familiar",
  "Imóvel desejado",
  "Financiamento",
  "Resultado",
];

export function ProgressBar({ step, totalSteps, progress }: ProgressBarProps) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex justify-between text-sm text-slate-600">
        <span>
          Etapa {step} de {totalSteps}
        </span>
        <span className="font-medium text-[var(--caixa-blue)]">
          {STEP_LABELS[step - 1]}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--caixa-green)] to-[var(--caixa-blue)] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
