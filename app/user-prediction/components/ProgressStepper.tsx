import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface ProgressStepperProps {
  steps: readonly string[];
  currentStep: number;
}

export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <nav aria-label="Form progress">
      <ol className="flex items-center">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className={cn("flex items-center", !isLast && "flex-1")}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    isComplete || isCurrent ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500",
                    isCurrent && "ring-4 ring-blue-100"
                  )}
                >
                  {isComplete ? <Check className="size-4" aria-hidden="true" /> : stepNumber}
                </span>
                <span
                  className={cn(
                    "hidden text-sm font-medium sm:block",
                    isCurrent ? "text-slate-900" : isComplete ? "text-slate-700" : "text-slate-500"
                  )}
                >
                  {label}
                </span>
              </div>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn("mx-3 h-0.5 flex-1 rounded-full", isComplete ? "bg-blue-600" : "bg-slate-200")}
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-sm font-medium text-slate-600 sm:hidden">
        Step {currentStep} of {steps.length}: {steps[currentStep - 1]}
      </p>
    </nav>
  );
}
