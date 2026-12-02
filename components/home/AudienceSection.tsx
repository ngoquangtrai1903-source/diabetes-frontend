import Link from "next/link";
import { ArrowRight, HeartPulse, Stethoscope, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Audience {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  cta: string;
}

const AUDIENCES: Audience[] = [
  {
    icon: HeartPulse,
    title: "For individuals",
    description:
      "A quick home screening based on everyday health and lifestyle information. Results are explained in plain language with practical next steps.",
    href: "/user-prediction",
    cta: "Start screening",
  },
  {
    icon: Stethoscope,
    title: "For clinicians",
    description:
      "Enter clinical measurements such as HbA1c and blood glucose, and review SHAP-based explanations for each patient.",
    href: "/doctor",
    cta: "Open clinician portal",
  },
];

export function AudienceSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-20" aria-labelledby="audience-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Who it’s for"
          title="Built for individuals and clinicians"
          description="Choose the path that fits you. Both use the same trusted prediction engine."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {AUDIENCES.map((audience) => (
            <Card key={audience.title} className="flex flex-col p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <audience.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{audience.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">{audience.description}</p>
              <Link
                href={audience.href}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                {audience.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
