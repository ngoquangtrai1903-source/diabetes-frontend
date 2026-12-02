"use client";

import { useState } from "react";
import { BookOpen, Cpu, Info, type LucideIcon } from "lucide-react";
import { ModelTab } from "@/components/about/ModelTab";
import { OverviewTab } from "@/components/about/OverviewTab";
import { ResearchTab } from "@/components/about/ResearchTab";
import { cn } from "@/lib/cn";

type TabId = "overview" | "model" | "research";

const TABS: Array<{ id: TabId; label: string; icon: LucideIcon }> = [
  { id: "overview", label: "Overview", icon: Info },
  { id: "model", label: "AI model", icon: Cpu },
  { id: "research", label: "Research", icon: BookOpen },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold text-blue-700">About</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">About DiabeTwin</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            An advanced AI-powered diabetes prediction system that provides accurate and timely screening support.
          </p>
        </div>
      </section>

      <div className="sticky top-16 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div
          role="tablist"
          aria-label="About sections"
          className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 sm:px-6"
        >
          {TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-4 text-sm font-semibold transition-colors",
                  isSelected
                    ? "border-blue-600 text-blue-700"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                )}
              >
                <tab.icon className="size-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "model" && <ModelTab />}
        {activeTab === "research" && <ResearchTab />}
      </div>
    </>
  );
}
