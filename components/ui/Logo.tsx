import { cn } from "@/lib/cn";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9 shrink-0", className)} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="#2563eb" />
      <path
        d="M20 7.5C20 7.5 11.5 16.6 11.5 22.2a8.5 8.5 0 0 0 17 0c0-5.6-8.5-14.7-8.5-14.7Z"
        fill="#ffffff"
      />
      <path
        d="M14.5 22.5h2.6l1.6-3.2 2.4 5.6 1.6-2.4h3"
        fill="none"
        stroke="#2563eb"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className }: LogoMarkProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-slate-900">
          Diabe<span className="text-blue-600">Twin</span>
        </span>
        <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-slate-500">
          Health AI
        </span>
      </span>
    </span>
  );
}
