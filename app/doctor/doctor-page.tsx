"use client";

import { useEffect, useState } from "react";
import { Stethoscope } from "lucide-react";
import { EnhancedResultsDisplay, type AssessmentResults } from "@/components/EnhancedResultsDisplay";
import { PatientForm, type PatientFormValues } from "@/components/PatientForm";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { predictClinical } from "@/lib/api";
import { calculateBmi } from "@/lib/bmi";
import type { RiskLevel } from "@/lib/risk";

function toClinicalRiskLevel(probabilityPercent: number): RiskLevel {
  if (probabilityPercent > 70) return "high";
  if (probabilityPercent > 30) return "medium";
  return "low";
}

export default function DoctorPage() {
  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (results) window.scrollTo(0, 0);
  }, [results]);

  const handleAnalyze = async (values: PatientFormValues) => {
    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const response = await predictClinical({
        gender: values.gender || "Male",
        age: values.age || 0,
        smoking_history: values.smoking || "never",
        hypertension: values.hypertension ? 1 : 0,
        heart_disease: values.heart_disease ? 1 : 0,
        bmi: calculateBmi(values.height, values.weight),
        hba1c: values.hba1c || 0,
        glucose: values.glucose || 0,
      });

      setResults({
        probability: response.probability / 100,
        conclusion: response.status,
        riskLevel: toClinicalRiskLevel(response.probability),
        impacts: response.impacts || [],
        aiAdvice: response.ai_advice || "",
      });
    } catch (error) {
      console.error("Clinical prediction error:", error);
      setErrorMessage(
        "The clinical analysis could not be completed. Check that the backend is running, then try again. No result has been generated."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8">
        <Badge tone="blue">
          <Stethoscope className="size-3.5" aria-hidden="true" />
          Clinician mode
        </Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Clinical risk assessment</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">
          Enter the patient’s clinical measurements to generate an AI-supported risk estimate with factor-level
          explanations.
        </p>
      </header>

      {errorMessage && <Alert className="mb-6">{errorMessage}</Alert>}

      {results ? (
        <EnhancedResultsDisplay results={results} onReset={() => setResults(null)} isDoctorMode />
      ) : (
        <PatientForm onSubmit={handleAnalyze} isLoading={isAnalyzing} />
      )}
    </div>
  );
}
