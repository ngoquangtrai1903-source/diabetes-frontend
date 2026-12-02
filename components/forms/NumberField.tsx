"use client";

import type { ReactNode } from "react";
import { useId } from "react";
import { INPUT_CLASSES } from "@/components/forms/field-styles";

interface NumberFieldProps {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  errorMessage?: string;
  footer?: ReactNode;
  onChange: (value: number) => void;
}

export function NumberField({
  label,
  hint,
  value,
  min,
  max,
  step,
  errorMessage,
  footer,
  onChange,
}: NumberFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, errorMessage && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-900">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={Number.isNaN(value) ? "" : value}
        aria-invalid={errorMessage ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value === "" ? Number.NaN : Number(event.target.value))}
        className={INPUT_CLASSES}
      />
      {hint && (
        <p id={hintId} className="text-xs text-slate-500">
          {hint}
        </p>
      )}
      {errorMessage && (
        <p id={errorId} className="text-sm text-rose-700">
          {errorMessage}
        </p>
      )}
      {footer}
    </div>
  );
}
