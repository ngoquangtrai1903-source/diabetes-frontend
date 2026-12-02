import { Activity, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface StepActionsProps {
  onBack?: () => void;
  onNext: () => void;
  nextLabel: string;
  isFinalStep?: boolean;
}

export function StepActions({ onBack, onNext, nextLabel, isFinalStep = false }: StepActionsProps) {
  return (
    <div className="mt-10 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <Button variant="secondary" size="lg" onClick={onBack} className="sm:min-w-36">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </Button>
      ) : (
        <span className="hidden sm:block" />
      )}
      <Button size="lg" onClick={onNext} className="sm:min-w-44">
        {nextLabel}
        {isFinalStep ? (
          <Activity className="size-4" aria-hidden="true" />
        ) : (
          <ArrowRight className="size-4" aria-hidden="true" />
        )}
      </Button>
    </div>
  );
}
