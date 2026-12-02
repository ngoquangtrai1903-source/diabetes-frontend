import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-3">
          <Logo />
          <p>© 2026 DiabeTwin · AI-Powered Health Assessment</p>
        </div>
        <p className="max-w-md sm:text-right">
          Results are for reference only. Consult a healthcare professional for medical advice.
        </p>
      </div>
    </footer>
  );
}
