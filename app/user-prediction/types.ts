import type { FeatureImpact, RiskLevel } from "@/lib/risk";

export interface UserFormData {
  sex: number;
  age: number;
  height: number;
  weight: number;
  genhlth: number;
  highBP: number;
  highChol: number;
  cholCheck: number;
  stroke: number;
  heartDis: number;
  diffWalk: number;
  smoker: number;
  physAct: number;
  fruits: number;
  veggies: number;
  hvyAlcohol: number;
  mentHlth: number;
  physHlth: number;
}

export type UpdateField = (field: keyof UserFormData, value: number) => void;

export interface PredictionResults {
  probability: number;
  riskLevel: RiskLevel;
  impacts: FeatureImpact[];
  aiAdvice: string;
}
