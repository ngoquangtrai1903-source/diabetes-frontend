import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";

const STATS = [
  { value: "95%", label: "Accuracy", description: "State-of-the-art model" },
  { value: "15K+", label: "Users", description: "Trusting DiabeTwin" },
  { value: "80%", label: "Recall Score", description: "Clinical validation" },
  { value: "<10s", label: "Speed", description: "Average analysis time" },
];

export function ImpactSection() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="impact-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our impact" title="Trusted by people, validated by data" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
