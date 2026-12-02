import { ChoiceGroup } from "@/components/forms/ChoiceGroup";
import { MEDICAL_QUESTIONS, YES_NO_OPTIONS } from "../constants";
import type { UpdateField, UserFormData } from "../types";
import { StepActions } from "./StepActions";

interface MedicalStepProps {
  formData: UserFormData;
  updateField: UpdateField;
  onNext: () => void;
  onBack: () => void;
}

export function MedicalStep({ formData, updateField, onNext, onBack }: MedicalStepProps) {
  return (
    <section aria-labelledby="medical-step-heading">
      <h2 id="medical-step-heading" className="text-xl font-bold text-slate-900">
        Medical history
      </h2>
      <p className="mt-1 text-sm text-slate-600">Answer yes or no. If you are unsure, choose the closest option.</p>

      <div className="mt-8 space-y-8">
        {MEDICAL_QUESTIONS.map((item) => (
          <ChoiceGroup
            key={item.field}
            legend={item.question}
            options={YES_NO_OPTIONS}
            value={formData[item.field]}
            onChange={(value) => updateField(item.field, value)}
          />
        ))}
      </div>

      <StepActions onBack={onBack} onNext={onNext} nextLabel="Continue" />
    </section>
  );
}
