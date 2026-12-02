import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";

type AlertTone = "error" | "warning";

const TONE_CLASSES: Record<AlertTone, string> = {
  error: "border-rose-200 bg-rose-50 text-rose-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
};

interface AlertProps {
  tone?: AlertTone;
  className?: string;
  children: ReactNode;
}

export function Alert({ tone = "error", className, children }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn("flex gap-3 rounded-xl border p-4 text-sm leading-relaxed", TONE_CLASSES[tone], className)}
    >
      <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 space-y-1">{children}</div>
    </div>
  );
}
