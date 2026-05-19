import type { ReactNode } from "react";
import { Tooltip } from "./Tooltip";

interface FieldLabelProps {
  htmlFor?: string;
  children: ReactNode;
  tooltip?: string;
  required?: boolean;
}

export function FieldLabel({
  htmlFor,
  children,
  tooltip,
  required,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center text-sm font-medium text-slate-700"
    >
      {children}
      {required && <span className="ml-0.5 text-red-500">*</span>}
      {tooltip && <Tooltip content={tooltip} />}
    </label>
  );
}
