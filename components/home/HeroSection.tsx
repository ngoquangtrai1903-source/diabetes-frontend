import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

const TRUST_POINTS = [
  "About two minutes to complete",
  "Explains every factor behind the result",
  "Works on phone, tablet, and desktop",
];

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-slate-200 bg-white">
      <Image
        src="/images/healthy-lifestyle-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[80%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-white/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:from-35% lg:via-white/85 lg:via-45% lg:to-transparent lg:to-65%"
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-2xl animate-fade-in-up">
          <Badge tone="blue">
            <Sparkles className="size-3.5" aria-hidden="true" />
            AI-Powered Health Assessment
          </Badge>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Know your diabetes risk, <span className="text-blue-600">clearly.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Answer a short set of questions about your health and lifestyle. DiabeTwin estimates your risk with AI and
            explains which factors matter most.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/user-prediction" className={buttonClasses({ size: "lg" })}>
              Check my risk
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/doctor" className={buttonClasses({ variant: "secondary", size: "lg" })}>
              Clinician portal
            </Link>
          </div>

          <ul className="mt-8 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
