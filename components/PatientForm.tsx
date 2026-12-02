"use client";

import { useState } from "react";
import { LoaderCircle, Sparkles } from "lucide-react";
import { BmiSummary } from "@/components/BmiSummary";
import { ChoiceGroup } from "@/components/forms/ChoiceGroup";
import { NumberField } from "@/components/forms/NumberField";
import { SelectField } from "@/components/forms/SelectField";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { calculateBmi } from "@/lib/bmi";

export interface PatientFormValues {
  gender: string;
  age: number;
  smoking: string;
  hypertension: boolean;
  heart_disease: boolean;
  height: number;
  weight: number;
  hba1c: number;
  glucose: number;
}

interface PatientFormProps {
  onSubmit: (values: PatientFormValues) => void;
  isLoading: boolean;
}

const INITIAL_VALUES: PatientFormValues = {
  gender: "Male",
  age: 45,
  smoking: "never",
  hypertension: false,
  heart_disease: false,
  height: 1.7,
  weight: 70,
  hba1c: 5.5,
  glucose: 100,
};

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
];

const SMOKING_OPTIONS = [
  { value: "never", label: "Never" },
  { value: "former", label: "Former" },
  { value: "current", label: "Current" },
  { value: "ever", label: "Sometimes" },
  { value: "not current", label: "Not current" },
  { value: "No Info", label: "Unknown" },
];

const YES_NO_OPTIONS = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];

function isOutOfRange(value: number, min: number, max: number): boolean {
  return Number.isNaN(value) || value < min || value > max;
}

function getHba1cStatus(hba1c: number): { label: string; className: string } {
  if (hba1c < 5.7) return { label: "Normal", className: "text-emerald-700" };
  if (hba1c < 6.5) return { label: "Prediabetes range", className: "text-amber-800" };
  return { label: "High-risk range", className: "text-rose-700" };
}

function getGlucoseStatus(glucose: number): { label: string; className: string } {
  if (glucose < 100) return { label: "Normal", className: "text-emerald-700" };
  if (glucose < 126) return { label: "Prediabetes range", className: "text-amber-800" };
  return { label: "Diabetes range", className: "text-rose-700" };
}

function validateValues(values: PatientFormValues): string[] {
  const errors: string[] = [];

  if (isOutOfRange(values.height, 0.5, 2.5)) errors.push("Height must be between 0.5 m and 2.5 m.");
  if (isOutOfRange(values.weight, 20, 300)) errors.push("Weight must be between 20 kg and 300 kg.");
  if (isOutOfRange(values.age, 0, 120)) errors.push("Age must be between 0 and 120 years.");
  if (isOutOfRange(values.hba1c, 3, 15)) errors.push("HbA1c must be between 3% and 15%.");
  if (isOutOfRange(values.glucose, 50, 500)) errors.push("Blood glucose must be between 50 and 500 mg/dL.");

  return errors;
}

export function PatientForm({ onSubmit, isLoading }: PatientFormProps) {
  const [values, setValues] = useState<PatientFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<string[]>([]);

  const updateValue = <K extends keyof PatientFormValues>(field: K, value: PatientFormValues[K]) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors.length > 0) setErrors([]);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateValues(values);
    setErrors(validationErrors);
    if (validationErrors.length > 0) return;

    onSubmit(values);
  };

  const bmi = calculateBmi(values.height, values.weight);
  const hba1cStatus = getHba1cStatus(values.hba1c);
  const glucoseStatus = getGlucoseStatus(values.glucose);

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby="patient-form-heading">
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-6 sm:p-8">
          <h2 id="patient-form-heading" className="text-lg font-semibold text-slate-900">
            Patient information
          </h2>
          <p className="mt-1 text-sm text-slate-600">Complete all sections. Values are checked before analysis.</p>
        </div>

        <div className="space-y-10 p-6 sm:p-8">
          {errors.length > 0 && (
            <Alert>
              <p className="font-semibold">Please check the following information:</p>
              <ul className="list-disc space-y-1 pl-5">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </Alert>
          )}

          <FormSection step={1} title="Personal information">
            <div className="grid gap-6 md:grid-cols-3">
              <SelectField
                label="Gender"
                value={values.gender}
                options={GENDER_OPTIONS}
                onChange={(value) => updateValue("gender", value)}
              />
              <NumberField
                label="Age (years)"
                min={0}
                max={100}
                step={1}
                value={values.age}
                errorMessage={isOutOfRange(values.age, 0, 120) ? "Enter an age between 0 and 120." : undefined}
                onChange={(value) => updateValue("age", value)}
              />
              <SelectField
                label="Smoking history"
                value={values.smoking}
                options={SMOKING_OPTIONS}
                onChange={(value) => updateValue("smoking", value)}
              />
            </div>
          </FormSection>

          <FormSection step={2} title="Medical history">
            <div className="grid gap-6 md:grid-cols-2">
              <ChoiceGroup
                legend="High blood pressure"
                options={YES_NO_OPTIONS}
                value={values.hypertension ? 1 : 0}
                onChange={(value) => updateValue("hypertension", value === 1)}
              />
              <ChoiceGroup
                legend="Heart disease"
                options={YES_NO_OPTIONS}
                value={values.heart_disease ? 1 : 0}
                onChange={(value) => updateValue("heart_disease", value === 1)}
              />
            </div>
          </FormSection>

          <FormSection step={3} title="Physical measurements">
            <div className="grid gap-6 md:grid-cols-3">
              <NumberField
                label="Height (m)"
                hint="Range 0.5 to 2.5"
                min={0.5}
                max={2.5}
                step={0.01}
                value={values.height}
                errorMessage={isOutOfRange(values.height, 0.5, 2.5) ? "Height must be between 0.5 and 2.5 m." : undefined}
                onChange={(value) => updateValue("height", value)}
              />
              <NumberField
                label="Weight (kg)"
                hint="Range 20 to 300"
                min={20}
                max={300}
                step={0.5}
                value={values.weight}
                errorMessage={isOutOfRange(values.weight, 20, 300) ? "Weight must be between 20 and 300 kg." : undefined}
                onChange={(value) => updateValue("weight", value)}
              />
              <div className="flex items-end">
                <BmiSummary bmi={bmi} />
              </div>
            </div>
          </FormSection>

          <FormSection step={4} title="Clinical measurements">
            <div className="grid gap-6 md:grid-cols-2">
              <NumberField
                label="HbA1c (%)"
                min={3}
                max={15}
                step={0.1}
                value={values.hba1c}
                errorMessage={isOutOfRange(values.hba1c, 3, 15) ? "HbA1c must be between 3% and 15%." : undefined}
                onChange={(value) => updateValue("hba1c", value)}
                footer={
                  <p className={`text-sm font-medium ${hba1cStatus.className}`} aria-live="polite">
                    Status: {hba1cStatus.label}
                  </p>
                }
              />
              <NumberField
                label="Blood glucose (mg/dL)"
                min={50}
                max={500}
                step={1}
                value={values.glucose}
                errorMessage={
                  isOutOfRange(values.glucose, 50, 500) ? "Glucose must be between 50 and 500 mg/dL." : undefined
                }
                onChange={(value) => updateValue("glucose", value)}
                footer={
                  <p className={`text-sm font-medium ${glucoseStatus.className}`} aria-live="polite">
                    Status: {glucoseStatus.label}
                  </p>
                }
              />
            </div>
          </FormSection>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-6 sm:p-8">
          <Button type="submit" size="lg" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <LoaderCircle className="size-5 motion-safe:animate-spin" aria-hidden="true" />
                Analyzing…
              </>
            ) : (
              <>
                <Sparkles className="size-5" aria-hidden="true" />
                Analyze risk assessment
              </>
            )}
          </Button>
        </div>
      </Card>
    </form>
  );
}

function FormSection({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
          {step}
        </span>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      </div>
      {children}
    </section>
  );
}
