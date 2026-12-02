import { Card } from "@/components/ui/Card";

interface StatCardProps {
  value: string;
  label: string;
  description: string;
}

export function StatCard({ value, label, description }: StatCardProps) {
  return (
    <Card className="p-6">
      <p className="text-3xl font-bold tracking-tight text-blue-600 sm:text-4xl">{value}</p>
      <p className="mt-2 font-semibold text-slate-900">{label}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </Card>
  );
}
