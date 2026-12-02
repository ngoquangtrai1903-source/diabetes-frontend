import { Eye, Lightbulb, ShieldCheck, Smartphone, Target, Zap, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";

const STATS = [
  { value: "95%", label: "Accuracy", description: "Average model accuracy" },
  { value: "15,000+", label: "Users", description: "Have used the system" },
  { value: "80%", label: "Recall Score", description: "Coverage score" },
  { value: "<10s", label: "Speed", description: "Average analysis time" },
];

const TEAM = [
  { name: "Mr. Ngô Quang Trãi", role: "ML Engineer", description: "Machine Learning Engineer, FPT University" },
  { name: "Mr. Đào Đức Anh Kiệt", role: "AI Engineer", description: "Full-stack Developer, FPT University" },
  { name: "Mr. Nguyễn Nho Huy Hoàng", role: "Data Scientist", description: "Data Science Specialist, FPT University" },
  { name: "Mr. Phan Văn Quốc", role: "Researcher", description: "Project Lead & Researcher, FPT University" },
];

const FEATURES: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: Target,
    title: "Accurate prediction",
    description: "Uses advanced ML algorithms with high accuracy, validated by clinical research.",
  },
  {
    icon: Eye,
    title: "SHAP analysis",
    description: "Transparent explanations of the factors affecting your prediction results.",
  },
  { icon: Zap, title: "Instant results", description: "Get detailed analysis results in just a few seconds." },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    description: "Your health data is protected, and no personal information is stored.",
  },
  {
    icon: Lightbulb,
    title: "AI consultation",
    description: "Get personalized recommendations based on your health condition.",
  },
  { icon: Smartphone, title: "Cross-platform", description: "Use it on any device: computer, phone, or tablet." },
];

function getInitials(name: string): string {
  const words = name.replace(/^Mr\.\s*/, "").trim().split(/\s+/);
  return `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`.toUpperCase();
}

export function OverviewTab() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="mission-heading" className="rounded-2xl border border-blue-100 bg-blue-50 p-8 sm:p-10">
        <h2 id="mission-heading" className="text-2xl font-bold text-slate-900">
          Our mission
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-700">
          <p>
            DiabeTwin was developed with the mission to <strong>democratize access to healthcare</strong> through
            advanced AI technology. We believe everyone deserves access to accurate, fast, and easy-to-use health
            assessment tools.
          </p>
          <p>
            Diabetes affects millions of people worldwide, and early detection can save lives and improve quality of
            life. That is why we built DiabeTwin: to bring advanced prediction tools to everyone.
          </p>
        </div>
      </section>

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="text-2xl font-bold text-slate-900">
          Statistics and impact
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section aria-labelledby="team-heading">
        <h2 id="team-heading" className="text-2xl font-bold text-slate-900">
          Development team
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <li key={member.name}>
              <Card className="flex h-full flex-col items-center p-6 text-center">
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700"
                >
                  {getInitials(member.name)}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-blue-700">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{member.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-2xl font-bold text-slate-900">
          Key features
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <Card className="h-full p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{feature.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
