"use client";

import { useId } from "react";

interface SliderFieldProps {
  label: string;
  hint?: string;
  value: number;
  valueLabel: string;
  min: number;
  max: number;
  step?: number;
  minLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
}

export function SliderField({
  label,
  hint,
  value,
  valueLabel,
  min,
  max,
  step = 1,
  minLabel,
  maxLabel,
  onChange,
}: SliderFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-slate-900">
          {label}
        </label>
        <output htmlFor={id} className="text-sm font-semibold tabular-nums text-blue-700">
          {valueLabel}
        </output>
      </div>
      {hint && (
        <p id={hintId} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-describedby={hint ? hintId : undefined}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full cursor-pointer accent-blue-600"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
