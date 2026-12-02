import type { FeatureImpact } from "@/lib/risk";
import { cn } from "@/lib/cn";

interface FeatureImpactChartProps {
  impacts: FeatureImpact[];
}

export function FeatureImpactChart({ impacts }: FeatureImpactChartProps) {
  const maxAbsImpact = Math.max(...impacts.map((item) => Math.abs(item.impact)), 1);

  return (
    <div className="space-y-5">
      <ul className="space-y-4">
        {impacts.map((item, index) => {
          const isIncreasingRisk = item.impact > 0;
          const barWidth = `${(Math.abs(item.impact) / maxAbsImpact) * 50}%`;

          return (
            <li key={`${item.feature}-${index}`}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="truncate text-sm font-medium text-slate-900">{item.feature}</span>
                <span
                  className={cn(
                    "shrink-0 text-sm font-semibold tabular-nums",
                    isIncreasingRisk ? "text-rose-700" : "text-emerald-700"
                  )}
                >
                  {isIncreasingRisk ? "+" : ""}
                  {item.impact.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-3 overflow-hidden rounded-full bg-slate-100">
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 z-10 w-px bg-slate-300" />
                <div
                  className={cn(
                    "absolute inset-y-0 rounded-full transition-[width] duration-700 ease-out",
                    isIncreasingRisk ? "left-1/2 bg-rose-500" : "right-1/2 bg-emerald-500"
                  )}
                  style={{ width: barWidth }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-4 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-sm bg-rose-500" />
          Increases risk
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-sm bg-emerald-500" />
          Lowers risk
        </span>
      </div>
    </div>
  );
}
