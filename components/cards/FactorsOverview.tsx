"use client";

import { useId, useState } from "react";
import { ChevronDown, ShieldCheck, TriangleAlert, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import type { FeatureImpact } from "@/lib/risk";

interface FactorsOverviewProps {
  impacts: FeatureImpact[];
}

const GROUP_TONES = {
  rose: {
    panel: "border-rose-200 bg-rose-50 hover:bg-rose-100/70",
    accent: "text-rose-700",
    icon: "bg-white text-rose-600",
    row: "border-rose-100",
  },
  emerald: {
    panel: "border-emerald-200 bg-emerald-50 hover:bg-emerald-100/70",
    accent: "text-emerald-700",
    icon: "bg-white text-emerald-600",
    row: "border-emerald-100",
  },
} as const;

interface FactorGroupProps {
  title: string;
  icon: LucideIcon;
  tone: keyof typeof GROUP_TONES;
  count: number;
  subtitle: string;
  items: FeatureImpact[];
  emptyText: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FactorGroup({ title, icon: Icon, tone, count, subtitle, items, emptyText, isOpen, onToggle }: FactorGroupProps) {
  const listId = useId();
  const styles = GROUP_TONES[tone];

  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={onToggle}
        className={cn("flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors", styles.panel)}
      >
        <span className="flex items-center gap-3">
          <span className={cn("flex size-10 items-center justify-center rounded-lg", styles.icon)}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className={cn("block text-xs font-semibold uppercase tracking-wide", styles.accent)}>{title}</span>
            <span className="block text-2xl font-bold tabular-nums text-slate-900">{count}</span>
          </span>
        </span>
        <span className="flex items-center gap-2 text-right">
          <span className="hidden text-xs text-slate-600 sm:block">{subtitle}</span>
          <ChevronDown
            className={cn("size-5 text-slate-500 transition-transform", isOpen && "rotate-180")}
            aria-hidden="true"
          />
        </span>
      </button>

      {isOpen && (
        <ul id={listId} className="mt-2 space-y-2">
          {items.length > 0 ? (
            items.map((factor, index) => (
              <li
                key={`${factor.feature}-${index}`}
                className={cn("flex items-center justify-between gap-3 rounded-lg border bg-white px-3 py-2", styles.row)}
              >
                <span className="text-sm font-medium text-slate-900">{factor.feature}</span>
                <span className={cn("text-sm font-semibold tabular-nums", styles.accent)}>
                  {factor.impact > 0 ? "+" : ""}
                  {factor.impact.toFixed(1)}%
                </span>
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-sm text-slate-600">{emptyText}</li>
          )}
        </ul>
      )}
    </div>
  );
}

export function FactorsOverview({ impacts }: FactorsOverviewProps) {
  const [isRiskOpen, setIsRiskOpen] = useState(false);
  const [isProtectiveOpen, setIsProtectiveOpen] = useState(false);

  const riskFactors = impacts.filter((item) => item.impact > 0).sort((a, b) => b.impact - a.impact);
  const protectiveFactors = impacts.filter((item) => item.impact < 0).sort((a, b) => a.impact - b.impact);

  const averageRiskImpact =
    riskFactors.reduce((sum, item) => sum + item.impact, 0) / Math.max(riskFactors.length, 1);

  return (
    <Card className="p-6">
      <h3 className="text-base font-semibold text-slate-900">Factor summary</h3>

      <div className="mt-4 space-y-3">
        <FactorGroup
          title="Risk factors"
          icon={TriangleAlert}
          tone="rose"
          count={riskFactors.length}
          subtitle={`Average impact +${averageRiskImpact.toFixed(1)}%`}
          items={riskFactors}
          emptyText="No risk factors detected"
          isOpen={isRiskOpen}
          onToggle={() => setIsRiskOpen((open) => !open)}
        />
        <FactorGroup
          title="Protective factors"
          icon={ShieldCheck}
          tone="emerald"
          count={protectiveFactors.length}
          subtitle="Healthy choices detected"
          items={protectiveFactors}
          emptyText="No protective factors detected"
          isOpen={isProtectiveOpen}
          onToggle={() => setIsProtectiveOpen((open) => !open)}
        />
      </div>
    </Card>
  );
}
