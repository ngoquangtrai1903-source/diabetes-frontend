import { ChoiceGroup } from "@/components/forms/ChoiceGroup";
import { SliderField } from "@/components/forms/SliderField";
import { LIFESTYLE_QUESTIONS, YES_NO_OPTIONS } from "../constants";
import type { UpdateField, UserFormData } from "../types";
import { StepActions } from "./StepActions";

interface LifestyleStepProps {
  formData: UserFormData;
  updateField: UpdateField;
  onBack: () => void;
  onSubmit: () => void;
}

export function LifestyleStep({ formData, updateField, onBack, onSubmit }: LifestyleStepProps) {
  return (
    <section aria-labelledby="lifestyle-step-heading">
      <h2 id="lifestyle-step-heading" className="text-xl font-bold text-slate-900">
        Lifestyle and habits
      </h2>
      <p className="mt-1 text-sm text-slate-600">These habits have a strong influence on diabetes risk.</p>

      <div className="mt-8 space-y-8">
        {LIFESTYLE_QUESTIONS.map((item) => (
          <ChoiceGroup
            key={item.field}
            legend={item.question}
            options={YES_NO_OPTIONS}
            value={formData[item.field]}
            onChange={(value) => updateField(item.field, value)}
          />
        ))}

        <SliderField
          label="Days with poor mental health"
          hint="Over the past 30 days, how many days was your mental health not good?"
          value={formData.mentHlth}
          valueLabel={`${formData.mentHlth} ${formData.mentHlth === 1 ? "day" : "days"}`}
          min={0}
          max={30}
          minLabel="0 days"
          maxLabel="30 days"
          onChange={(value) => updateField("mentHlth", value)}
        />

        <SliderField
          label="Days with poor physical health"
          hint="Over the past 30 days, how many days was your physical health not good?"
          value={formData.physHlth}
          valueLabel={`${formData.physHlth} ${formData.physHlth === 1 ? "day" : "days"}`}
          min={0}
          max={30}
          minLabel="0 days"
          maxLabel="30 days"
          onChange={(value) => updateField("physHlth", value)}
        />
      </div>

      <StepActions onBack={onBack} onNext={onSubmit} nextLabel="Analyze my risk" isFinalStep />
    </section>
  );
}
