import { LoaderCircle } from "lucide-react";

export function AnalyzingState() {
  return (
    <div role="status" aria-live="polite" className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <LoaderCircle className="size-8 motion-safe:animate-spin" aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-xl font-semibold text-slate-900">Analyzing your answers</h2>
      <p className="mt-2 text-slate-600">This usually takes just a few seconds.</p>
    </div>
  );
}
