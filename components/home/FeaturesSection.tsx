import { Eye, Lightbulb, ShieldCheck, Smartphone, Target, Zap, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "Instant results",
    description: "Fast AI analysis that returns your estimate in seconds.",
  },
  {
    icon: Target,
    title: "Trained on large datasets",
    description: "Models built on large clinical and population health datasets.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    description: "Your health data is protected and never shared with third parties.",
  },
  {
    icon: Eye,
    title: "Transparent explanations",
    description: "SHAP-based explanations show why the model reached its result.",
  },
  {
    icon: Lightbulb,
    title: "Personalized guidance",
    description: "Recommendations based on your own health profile.",
  },
  {
    icon: Smartphone,
    title: "Works on any device",
    description: "Use it on a computer, phone, or tablet, wherever you are.",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-20" aria-labelledby="features-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Why DiabeTwin" title="Why choose DiabeTwin?" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
