export type BmiTone = "blue" | "emerald" | "amber" | "rose";

export function calculateBmi(heightMeters: number, weightKg: number): number {
  if (!Number.isFinite(heightMeters) || !Number.isFinite(weightKg)) return 0;
  if (heightMeters <= 0 || weightKg <= 0) return 0;
  return Number((weightKg / (heightMeters * heightMeters)).toFixed(1));
}

export function getBmiCategory(bmi: number): { label: string; tone: BmiTone } {
  if (bmi < 18.5) return { label: "Underweight", tone: "blue" };
  if (bmi < 25) return { label: "Normal", tone: "emerald" };
  if (bmi < 30) return { label: "Overweight", tone: "amber" };
  return { label: "Obese", tone: "rose" };
}
