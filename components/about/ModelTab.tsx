import { ExternalLink } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

interface ModelProfile {
  title: string;
  algorithm: string;
  description: React.ReactNode;
  points: React.ReactNode[];
  reportHref: string;
  reportLabel: string;
  accent: "blue" | "indigo";
}

const MODELS: ModelProfile[] = [
  {
    title: "Doctor model",
    algorithm: "AdaBoostClassifier",
    description: (
      <>
        Trained with <strong>AdaBoostClassifier</strong> on approximately <strong>100,000 clinical profiles</strong>,
        designed for hospital and clinic environments where doctors need high-accuracy diagnostic support.
      </>
    ),
    points: [
      <>
        Optimized for <strong>sensitivity (recall)</strong> to minimize missed diagnoses.
      </>,
      "Detailed results interface with SHAP explanations for each patient.",
      "Suitable for parallel use with standard diagnostic procedures.",
    ],
    reportHref: "/diabetes_report.html",
    reportLabel: "View doctor model training report",
    accent: "blue",
  },
  {
    title: "Home user model",
    algorithm: "LGBMClassifier",
    description: (
      <>
        Trained with <strong>LGBMClassifier</strong> on <strong>70,692 samples</strong> from the{" "}
        <strong>BRFSS (Behavioral Risk Factor Surveillance System)</strong>, focusing on behavioral and lifestyle
        factors.
      </>
    ),
    points: [
      <>
        Prioritizes <strong>speed and stability</strong> across many devices.
      </>,
      "User-friendly question design that helps non-medical users answer easily.",
      <>
        Enables home use for <strong>early risk screening</strong>, not as a replacement for doctors.
      </>,
    ],
    reportHref: "/diabetes_report_for_AI_at_home.html",
    reportLabel: "View home user model report",
    accent: "indigo",
  },
];

const ACCENT_CLASSES = {
  blue: { panel: "border-blue-200 bg-blue-50/50", title: "text-blue-900" },
  indigo: { panel: "border-indigo-200 bg-indigo-50/50", title: "text-indigo-900" },
} as const;

const TRAINING_METRICS = [
  { title: "Training samples", value: "~100,000", description: "Clinical patient profiles" },
  { title: "Use context", value: "Hospital", description: "Decision support for doctors" },
];

const HOME_METRICS = [
  { title: "BRFSS samples", value: "70,692", description: "Community health data from the CDC" },
  { title: "Objective", value: "Home screening", description: "Quick personal risk assessment" },
];

const FEATURE_IMPORTANCE = [
  { feature: "BMI and weight", importance: 23.5 },
  { feature: "Age", importance: 18.2 },
  { feature: "High blood pressure", importance: 15.7 },
  { feature: "Low activity", importance: 12.4 },
  { feature: "Family history", importance: 9.3 },
];

function MetricTile({ title, value, description }: { title: string; value: string; description: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-5">
      <p className="text-sm font-medium text-slate-600">{title}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </div>
  );
}

function ImportanceBar({ feature, importance }: { feature: string; importance: number }) {
  return (
    <li>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-700">{feature}</span>
        <span className="font-semibold tabular-nums text-blue-700">{importance}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        <div className="h-full rounded-full bg-blue-600" style={{ width: `${importance}%` }} />
      </div>
    </li>
  );
}

export function ModelTab() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="architecture-heading">
        <h2 id="architecture-heading" className="text-2xl font-bold text-slate-900">
          Dual AI model architecture
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600">
          DiabeTwin is designed as a <strong>twin AI system</strong> with two models, each optimized for a different
          context of use.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {MODELS.map((model) => (
            <Card key={model.title} className={cn("flex flex-col p-6 sm:p-8", ACCENT_CLASSES[model.accent].panel)}>
              <h3 className={cn("text-xl font-bold", ACCENT_CLASSES[model.accent].title)}>{model.title}</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">{model.algorithm}</p>
              <p className="mt-4 leading-relaxed text-slate-700">{model.description}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-slate-700">
                {model.points.map((point, index) => (
                  <li key={index} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={model.reportHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", className: "mt-6 w-full sm:w-fit" })}
              >
                {model.reportLabel}
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="quality-heading">
        <h2 id="quality-heading" className="text-2xl font-bold text-slate-900">
          Training data and model quality
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Doctor model (AdaBoost)</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {TRAINING_METRICS.map((metric) => (
                <MetricTile key={metric.title} {...metric} />
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-700">
              On the test set, the doctor model achieves <strong>high overall accuracy</strong>, with good ability to
              identify diabetes risk cases <strong>(positive-group recall of 80%)</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              The confusion matrix shows <strong>many correctly classified negative cases</strong>, while still
              prioritizing not missing high-risk patients.
            </p>
          </Card>

          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Home user model (LGBM)</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {HOME_METRICS.map((metric) => (
                <MetricTile key={metric.title} {...metric} />
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-700">
              On the test set, the LGBM model achieves <strong>precision of about 74%</strong> and{" "}
              <strong>recall of about 80%</strong> for the high-risk group, balancing detection against false alarms.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Results are presented in plain language, so users can understand their status without deep statistical
              knowledge.
            </p>
          </Card>
        </div>
      </section>

      <section aria-labelledby="explainability-heading">
        <h2 id="explainability-heading" className="text-2xl font-bold text-slate-900">
          Explainability and LLM assistant
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">SHAP: understanding why you are at risk</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Instead of returning only a yes or no number, DiabeTwin uses <strong>SHAP (SHapley Additive
              exPlanations)</strong> to measure how much each factor contributes to the prediction.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              You will see the <strong>top personal risk factors</strong>, such as age, BMI, blood pressure, smoking,
              and activity level, so you know what is increasing or decreasing your risk.
            </p>
            <p className="mt-4 text-xs text-slate-500">Illustrative average importance across the model.</p>
            <ul className="mt-4 space-y-4">
              {FEATURE_IMPORTANCE.map((item) => (
                <ImportanceBar key={item.feature} {...item} />
              ))}
            </ul>
          </Card>

          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">LLM assistant: explanations and next steps</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              After the ML model makes a prediction and SHAP identifies the key factors, a{" "}
              <strong>large language model (LLM)</strong> explains the results in everyday language.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-400" />
                Summarizes your current risk level: low, medium, or high.
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-400" />
                Explains why certain factors increase or decrease your risk.
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-400" />
                Suggests <strong>specific action steps</strong> for diet, exercise, and screenings.
              </li>
            </ul>
            <p className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
              Note: the LLM assistant serves only as <strong>reference consultation</strong>. All treatment-related
              decisions should be discussed with a specialist doctor.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
