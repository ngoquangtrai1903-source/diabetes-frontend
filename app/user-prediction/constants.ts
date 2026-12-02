import type { ChoiceOption } from "@/components/forms/ChoiceGroup";
import type { UserFormData } from "./types";

export const STEP_LABELS = ["Personal", "Medical", "Lifestyle"] as const;

export const INITIAL_FORM_DATA: UserFormData = {
  sex: 1,
  age: 5,
  height: 1.7,
  weight: 70,
  genhlth: 3,
  highBP: 0,
  highChol: 0,
  cholCheck: 1,
  stroke: 0,
  heartDis: 0,
  diffWalk: 0,
  smoker: 0,
  physAct: 1,
  fruits: 1,
  veggies: 1,
  hvyAlcohol: 0,
  mentHlth: 0,
  physHlth: 0,
};

export const SEX_OPTIONS: ChoiceOption<number>[] = [
  { value: 0, label: "Female" },
  { value: 1, label: "Male" },
];

export const YES_NO_OPTIONS: ChoiceOption<number>[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];

export const GENERAL_HEALTH_OPTIONS: ChoiceOption<number>[] = [
  { value: 1, label: "Excellent" },
  { value: 2, label: "Very good" },
  { value: 3, label: "Good" },
  { value: 4, label: "Fair" },
  { value: 5, label: "Poor" },
];

export const AGE_GROUP_OPTIONS = [
  { value: "1", label: "18–24" },
  { value: "2", label: "25–29" },
  { value: "3", label: "30–34" },
  { value: "4", label: "35–39" },
  { value: "5", label: "40–44" },
  { value: "6", label: "45–49" },
  { value: "7", label: "50–54" },
  { value: "8", label: "55–59" },
  { value: "9", label: "60–64" },
  { value: "10", label: "65–69" },
  { value: "11", label: "70–74" },
  { value: "12", label: "75–79" },
  { value: "13", label: "80+" },
];

export const MEDICAL_QUESTIONS: Array<{ field: keyof UserFormData; question: string }> = [
  { field: "highBP", question: "Have you ever been told you have high blood pressure?" },
  { field: "highChol", question: "Have you ever been told you have high cholesterol?" },
  { field: "cholCheck", question: "Have you had your cholesterol checked in the past 5 years?" },
  { field: "stroke", question: "Have you ever had a stroke?" },
  { field: "heartDis", question: "Have you ever had coronary heart disease or a heart attack?" },
  { field: "diffWalk", question: "Do you have serious difficulty walking or climbing stairs?" },
];

export const LIFESTYLE_QUESTIONS: Array<{ field: keyof UserFormData; question: string }> = [
  { field: "smoker", question: "Have you smoked at least 100 cigarettes in your lifetime?" },
  { field: "physAct", question: "Have you done physical activity in the past 30 days, outside of work?" },
  { field: "fruits", question: "Do you eat fruit at least once a day?" },
  { field: "veggies", question: "Do you eat vegetables at least once a day?" },
  {
    field: "hvyAlcohol",
    question: "Are you a heavy drinker? (Men: more than 14 drinks a week. Women: more than 7.)",
  },
];
