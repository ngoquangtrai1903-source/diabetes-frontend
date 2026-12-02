import Image from "next/image";
import { Sparkles } from "lucide-react";

export function HeroImage() {
  return (
    <figure className="animate-fade-in-up relative overflow-hidden rounded-3xl border border-slate-200 bg-sky-50 shadow-xl shadow-blue-900/10">
      <div className="relative aspect-[4/3] w-full lg:aspect-[5/4]">
        <Image
          src="/images/healthy-lifestyle-hero.png"
          alt="A healthy middle-aged couple jogging together along a sunlit park path"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
      </div>

      <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-xl bg-white/95 px-4 py-3 text-sm font-semibold text-slate-900 shadow-md backdrop-blur sm:inset-x-6 sm:bottom-6">
        <Sparkles className="size-4 shrink-0 text-blue-600" aria-hidden="true" />
        Early screening, healthier habits
      </figcaption>
    </figure>
  );
}
