export type RiskLevel = "low" | "medium" | "high";

export interface FeatureImpact {
  feature: string;
  impact: number;
}

interface RiskStyle {
  label: string;
  summary: string;
  text: string;
  surface: string;
  border: string;
  hex: string;
  badgeTone: "emerald" | "amber" | "rose";
}

export const RISK_STYLES: Record<RiskLevel, RiskStyle> = {
  low: {
    label: "Low risk",
    summary: "Risk appears low. Keep up healthy habits and routine check-ups.",
    text: "text-emerald-700",
    surface: "bg-emerald-50",
    border: "border-emerald-200",
    hex: "#10b981",
    badgeTone: "emerald",
  },
  medium: {
    label: "Moderate risk",
    summary: "Moderate risk. Closer monitoring and lifestyle changes are advisable.",
    text: "text-amber-800",
    surface: "bg-amber-50",
    border: "border-amber-200",
    hex: "#f59e0b",
    badgeTone: "amber",
  },
  high: {
    label: "High risk",
    summary: "Elevated risk detected. A professional medical review is recommended.",
    text: "text-rose-700",
    surface: "bg-rose-50",
    border: "border-rose-200",
    hex: "#f43f5e",
    badgeTone: "rose",
  },
};
