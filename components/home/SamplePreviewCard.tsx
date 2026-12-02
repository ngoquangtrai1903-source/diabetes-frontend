import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const SAMPLE_FACTORS = [
  { label: "High blood pressure", value: "+8.2%", increasesRisk: true, width: "62%" },
  { label: "Physical activity", value: "-3.1%", increasesRisk: false, width: "24%" },
  { label: "Daily vegetables", value: "-1.4%", increasesRisk: false, width: "12%" },
];

export function SamplePreviewCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-blue-100/60 blur-2xl" />
      <Card className="p-6 shadow-lg shadow-slate-900/5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-500">Sample result</p>
          <Badge tone="amber">Moderate risk</Badge>
        </div>

        <p className="mt-5 text-5xl font-bold tracking-tight text-slate-900">34%</p>
        <p className="text-sm text-slate-500">Estimated probability</p>

        <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div className="h-full w-[34%] rounded-full bg-amber-500" />
        </div>

        <ul className="mt-8 space-y-4">
          {SAMPLE_FACTORS.map((factor) => (
            <li key={factor.label}>
              <div className="flex justify-between text-sm">
                <span className="text-slate-700">{factor.label}</span>
                <span className={cn("font-semibold tabular-nums", factor.increasesRisk ? "text-rose-600" : "text-emerald-600")}>
                  {factor.value}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                <div
                  className={cn("h-full rounded-full", factor.increasesRisk ? "bg-rose-400" : "bg-emerald-400")}
                  style={{ width: factor.width }}
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-slate-500">Illustrative example only.</p>
      </Card>
    </div>
  );
}
