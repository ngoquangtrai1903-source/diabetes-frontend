import { BmiSummary } from "@/components/BmiSummary";
import { ChoiceGroup } from "@/components/forms/ChoiceGroup";
import { SelectField } from "@/components/forms/SelectField";
import { SliderField } from "@/components/forms/SliderField";
import { calculateBmi } from "@/lib/bmi";
import { AGE_GROUP_OPTIONS, GENERAL_HEALTH_OPTIONS, SEX_OPTIONS } from "../constants";
import type { UpdateField, UserFormData } from "../types";
import { StepActions } from "./StepActions";

interface PersonalStepProps {
  formData: UserFormData;
  updateField: UpdateField;
  onNext: () => void;
}

export function PersonalStep({ formData, updateField, onNext }: PersonalStepProps) {
  const bmi = calculateBmi(formData.height, formData.weight);

  return (
    <section aria-labelledby="personal-step-heading">
      <h2 id="personal-step-heading" className="text-xl font-bold text-slate-900">
        About you
      </h2>
      <p className="mt-1 text-sm text-slate-600">Basic details help us compare your profile with population data.</p>

      <div className="mt-8 space-y-8">
        <ChoiceGroup
          legend="Sex"
          options={SEX_OPTIONS}
          value={formData.sex}
          onChange={(value) => updateField("sex", value)}
        />

        <SelectField
          label="Age group"
          value={String(formData.age)}
          options={AGE_GROUP_OPTIONS}
          onChange={(value) => updateField("age", Number(value))}
        />

        <div className="space-y-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
          <SliderField
            label="Height"
            value={formData.height}
            valueLabel={`${formData.height.toFixed(2)} m`}
            min={1.0}
            max={2.2}
            step={0.01}
            minLabel="1.00 m"
            maxLabel="2.20 m"
            onChange={(value) => updateField("height", value)}
          />
          <SliderField
            label="Weight"
            value={formData.weight}
            valueLabel={`${formData.weight} kg`}
            min={30}
            max={150}
            step={1}
            minLabel="30 kg"
            maxLabel="150 kg"
            onChange={(value) => updateField("weight", value)}
          />
          <BmiSummary bmi={bmi} />
        </div>

        <ChoiceGroup
          legend="How would you describe your general health?"
          columns={5}
          options={GENERAL_HEALTH_OPTIONS}
          value={formData.genhlth}
          onChange={(value) => updateField("genhlth", value)}
        />
      </div>

      <StepActions onNext={onNext} nextLabel="Continue" />
    </section>
  );
}
