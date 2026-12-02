import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export function CallToActionSection() {
  return (
    <section className="bg-blue-600" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-white sm:px-6 md:py-20">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to check your risk?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
          Start your diabetes risk assessment today with our advanced AI system.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/user-prediction" className={buttonClasses({ variant: "inverse", size: "lg" })}>
            Get started now
          </Link>
          <Link href="/about" className={buttonClasses({ variant: "outlineLight", size: "lg" })}>
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
