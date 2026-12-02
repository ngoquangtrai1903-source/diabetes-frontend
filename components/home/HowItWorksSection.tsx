import { Brain, ClipboardList, Gauge, Lightbulb, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: ClipboardList,
    title: "Answer a few questions",
    description: "Share basic personal, medical, and lifestyle details.",
  },
  {
    icon: Brain,
    title: "AI analysis",
    description: "Our model evaluates your answers in seconds.",
  },
  {
    icon: Gauge,
    title: "Review your risk",
    description: "See your estimated probability and the factors driving it.",
  },
  {
    icon: Lightbulb,
    title: "Act on guidance",
    description: "Get personalized suggestions to discuss with your doctor.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="how-it-works-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="From questions to clarity in four steps" />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-base font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
