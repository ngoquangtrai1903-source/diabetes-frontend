"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export interface ChoiceOption<T extends string | number> {
  value: T;
  label: string;
}

interface ChoiceGroupProps<T extends string | number> {
  legend: string;
  hint?: string;
  options: ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  columns?: 2 | 3 | 5;
}

const COLUMN_CLASSES: Record<NonNullable<ChoiceGroupProps<string | number>["columns"]>, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  5: "grid-cols-3 sm:grid-cols-5",
};

export function ChoiceGroup<T extends string | number>({
  legend,
  hint,
  options,
  value,
  onChange,
  columns = 2,
}: ChoiceGroupProps<T>) {
  const name = useId();
  const hintId = `${name}-hint`;

  return (
    <fieldset className="space-y-3" aria-describedby={hint ? hintId : undefined}>
      <legend className="text-sm font-semibold text-slate-900">{legend}</legend>
      {hint && (
        <p id={hintId} className="-mt-1 text-sm text-slate-500">
          {hint}
        </p>
      )}
      <div className={cn("grid gap-2", COLUMN_CLASSES[columns])}>
        {options.map((option) => (
          <label
            key={String(option.value)}
            className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50 has-[:checked]:text-blue-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-600 has-[:focus-visible]:ring-offset-2"
          >
            <input
              type="radio"
              name={name}
              value={String(option.value)}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
