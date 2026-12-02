import { Badge } from "@/components/ui/Badge";
import { getBmiCategory } from "@/lib/bmi";

interface BmiSummaryProps {
  bmi: number;
}

export function BmiSummary({ bmi }: BmiSummaryProps) {
  const category = getBmiCategory(bmi);

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div>
        <p className="text-sm font-medium text-slate-600">Body mass index (BMI)</p>
        <p className="text-2xl font-bold tabular-nums text-slate-900">{bmi.toFixed(1)}</p>
      </div>
      <Badge tone={category.tone}>{category.label}</Badge>
    </div>
  );
}
