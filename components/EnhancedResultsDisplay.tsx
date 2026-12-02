"use client";

import { Printer, RotateCcw } from "lucide-react";
import { RiskGaugeChart } from "@/components/charts/RiskGaugeChart";
import { FeatureImpactChart } from "@/components/charts/FeatureImpactChart";
import { FactorsOverview } from "@/components/cards/FactorsOverview";
import { RecommendationsPanel } from "@/components/cards/RecommendationsPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { RISK_STYLES, type FeatureImpact, type RiskLevel } from "@/lib/risk";

export interface AssessmentResults {
  probability: number;
  conclusion: string;
  riskLevel: RiskLevel;
  impacts: FeatureImpact[];
  aiAdvice: string;
}

interface EnhancedResultsDisplayProps {
  results: AssessmentResults;
  onReset: () => void;
  isDoctorMode?: boolean;
}

const POSITIVE_CONCLUSIONS = ["POSITIVE", "DƯƠNG TÍNH"];
const MAX_IMPACT_FACTORS = 8;

export function EnhancedResultsDisplay({ results, onReset, isDoctorMode = false }: EnhancedResultsDisplayProps) {
  const riskStyle = RISK_STYLES[results.riskLevel];
  const isPositive = POSITIVE_CONCLUSIONS.includes(results.conclusion);
  const percentage = (results.probability * 100).toFixed(1);

  const topImpacts = [...results.impacts]
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, MAX_IMPACT_FACTORS);

  return (
    <div className="animate-fade-in-up space-y-6">
      <section
        aria-labelledby="result-heading"
        className={cn("rounded-2xl border p-6 sm:p-8", riskStyle.surface, riskStyle.border)}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge tone={riskStyle.badgeTone}>{riskStyle.label}</Badge>
              <Badge tone={isPositive ? "rose" : "emerald"}>Result: {results.conclusion}</Badge>
            </div>
            <h2 id="result-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {isDoctorMode ? "Clinical risk assessment" : "Your diabetes risk assessment"}
            </h2>
            <p className={cn("text-base leading-relaxed", riskStyle.text)}>{riskStyle.summary}</p>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <p className="text-5xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-6xl">{percentage}%</p>
            <p className="mt-1 text-sm font-medium text-slate-600">Estimated probability</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-base font-semibold text-slate-900">Risk level</h3>
            <div className="mt-6">
              <RiskGaugeChart probability={results.probability} riskLevel={results.riskLevel} />
            </div>
          </Card>

          <FactorsOverview impacts={results.impacts} />
        </div>

        <div className="space-y-6 lg:col-span-3">
          <Card className="p-6">
            <h3 className="text-base font-semibold text-slate-900">Feature impact analysis</h3>
            <p className="mt-1 text-sm text-slate-600">
              How each factor shifts the estimated risk. Showing the {topImpacts.length} largest effects.
            </p>
            <div className="mt-6">
              <FeatureImpactChart impacts={topImpacts} />
            </div>
          </Card>

          <RecommendationsPanel aiAdvice={results.aiAdvice} isDoctorMode={isDoctorMode} />
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center print:hidden">
        <Button variant="secondary" size="lg" onClick={onReset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          New analysis
        </Button>
        <Button size="lg" onClick={() => window.print()}>
          <Printer className="size-4" aria-hidden="true" />
          Print report
        </Button>
      </div>
    </div>
  );
}
