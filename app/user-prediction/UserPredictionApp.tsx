"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { calculateBmi } from "@/lib/bmi";
import { predictHome } from "@/lib/api";
import type { RiskLevel } from "@/lib/risk";
import { INITIAL_FORM_DATA, STEP_LABELS } from "./constants";
import { AnalyzingState } from "./components/AnalyzingState";
import { LifestyleStep } from "./components/LifestyleStep";
import { MedicalStep } from "./components/MedicalStep";
import { PersonalStep } from "./components/PersonalStep";
import { ProgressStepper } from "./components/ProgressStepper";
import { UserResultsView } from "./components/UserResultsView";
import type { PredictionResults, UpdateField, UserFormData } from "./types";

type Step = 1 | 2 | 3;

function toRiskLevel(probability: number): RiskLevel {
  if (probability > 0.7) return "high";
  if (probability > 0.4) return "medium";
  return "low";
}

export default function UserPredictionApp() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<UserFormData>(INITIAL_FORM_DATA);
  const [results, setResults] = useState<PredictionResults | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const updateField: UpdateField = (field, value) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const response = await predictHome({
        HighBP: formData.highBP,
        HighChol: formData.highChol,
        CholCheck: formData.cholCheck,
        BMI: calculateBmi(formData.height, formData.weight),
        Smoker: formData.smoker,
        Stroke: formData.stroke,
        HeartDiseaseorAttack: formData.heartDis,
        PhysActivity: formData.physAct,
        Fruits: formData.fruits,
        Veggies: formData.veggies,
        HvyAlcoholConsump: formData.hvyAlcohol,
        GenHlth: formData.genhlth,
        MentHlth: formData.mentHlth,
        PhysHlth: formData.physHlth,
        DiffWalk: formData.diffWalk,
        Sex: formData.sex,
        Age: formData.age,
      });

      const probability = response.probability / 100;

      setResults({
        probability,
        riskLevel: toRiskLevel(probability),
        impacts: response.impacts || [],
        aiAdvice: response.ai_advice || "",
      });
    } catch (error) {
      console.error("Prediction error:", error);
      setErrorMessage("We could not analyze your answers. Check that the backend is running, then try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const restartAssessment = () => {
    setResults(null);
    setStep(1);
  };

  if (results) {
    return <UserResultsView results={results} onReset={restartAssessment} />;
  }

  if (isAnalyzing) {
    return <AnalyzingState />;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8">
        <p className="text-sm font-semibold text-blue-700">Home screening</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Check your diabetes risk</h1>
        <p className="mt-3 text-slate-600">
          Answer three short sections. You can go back at any time to change an answer.
        </p>
      </header>

      <Card className="p-6 sm:p-8">
        <ProgressStepper steps={STEP_LABELS} currentStep={step} />

        <div key={step} className="animate-fade-in-up">
          {step === 1 && (
            <PersonalStep formData={formData} updateField={updateField} onNext={() => setStep(2)} />
          )}
          {step === 2 && (
            <MedicalStep
              formData={formData}
              updateField={updateField}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <LifestyleStep
              formData={formData}
              updateField={updateField}
              onBack={() => setStep(2)}
              onSubmit={handleSubmit}
            />
          )}
        </div>

        {errorMessage && <Alert className="mt-6">{errorMessage}</Alert>}
      </Card>
    </div>
  );
}
