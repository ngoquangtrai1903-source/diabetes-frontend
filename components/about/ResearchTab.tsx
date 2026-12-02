"use client";

import { useId, useState } from "react";
import { BookOpen, ExternalLink, FileText, Search, type LucideIcon } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CLINICAL_GUIDELINES, RESEARCH_PAPERS, type ImpactLevel, type ResearchPaper } from "@/app/about/research-data";

const IMPACT_TONE: Record<ImpactLevel, BadgeTone> = {
  "Very High": "rose",
  High: "amber",
  Medium: "slate",
};

const EDUCATIONAL_RESOURCES: Array<{ icon: LucideIcon; title: string; description: string }> = [
  { icon: BookOpen, title: "Understanding diabetes", description: "Overview of diabetes, its causes, symptoms, and complications." },
  { icon: FileText, title: "Nutrition for diabetes", description: "Healthy eating guidelines for people living with diabetes." },
  { icon: FileText, title: "Exercise and lifestyle", description: "Suitable exercises and physical activities." },
  { icon: FileText, title: "Treatment medications", description: "Information about common diabetes treatment medications." },
];

function matchesQuery(paper: ResearchPaper, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  return [paper.title, paper.authors, paper.journal, paper.summary, ...paper.tags].some((field) =>
    field.toLowerCase().includes(normalized)
  );
}

function ExternalPaperLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-blue-700 hover:text-blue-800"
    >
      {children}
      <ExternalLink className="size-3.5" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function ResearchTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const searchId = useId();
  const filteredPapers = RESEARCH_PAPERS.filter((paper) => matchesQuery(paper, searchQuery));

  return (
    <div className="space-y-16">
      <section aria-labelledby="search-heading">
        <h2 id="search-heading" className="sr-only">
          Search the research library
        </h2>
        <div className="relative mx-auto max-w-2xl">
          <label htmlFor={searchId} className="sr-only">
            Search research papers and guidelines
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            placeholder="Search papers, authors, or topics"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-13 w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/15"
          />
        </div>
      </section>

      <section aria-labelledby="papers-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="papers-heading" className="text-2xl font-bold text-slate-900">
            Scientific research
          </h2>
          <p className="text-sm text-slate-600" aria-live="polite">
            {filteredPapers.length} of {RESEARCH_PAPERS.length} papers
          </p>
        </div>

        {filteredPapers.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
            No papers match your search. Try a different keyword.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {filteredPapers.map((paper) => (
              <li key={paper.title}>
                <Card className="p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-snug text-slate-900">{paper.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {paper.authors} · {paper.journal} ({paper.year})
                      </p>
                    </div>
                    <Badge tone={IMPACT_TONE[paper.impact]} className="shrink-0">
                      {paper.impact} impact
                    </Badge>
                  </div>

                  <p className="mt-4 leading-relaxed text-slate-700">{paper.summary}</p>

                  <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <ul className="flex flex-wrap gap-2">
                      {paper.tags.map((tag) => (
                        <li key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <ExternalPaperLink href={paper.link}>View details</ExternalPaperLink>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="guidelines-heading">
        <h2 id="guidelines-heading" className="text-2xl font-bold text-slate-900">
          Clinical guidelines
        </h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {CLINICAL_GUIDELINES.map((guideline) => (
            <li key={guideline.title}>
              <Card className="flex h-full flex-col p-6">
                <FileText className="size-6 text-blue-600" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-slate-900">{guideline.title}</h3>
                <p className="mt-2 text-sm font-medium text-blue-700">
                  {guideline.organization} · {guideline.year}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{guideline.summary}</p>
                <div className="mt-5">
                  {guideline.link ? (
                    <ExternalPaperLink href={guideline.link}>View guidelines</ExternalPaperLink>
                  ) : (
                    <span className="text-sm text-slate-500">Source link to be added</span>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="resources-heading">
        <h2 id="resources-heading" className="text-2xl font-bold text-slate-900">
          Educational resources
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {EDUCATIONAL_RESOURCES.map((resource) => (
            <li key={resource.title}>
              <Card className="flex h-full items-start gap-4 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <resource.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{resource.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{resource.description}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500">Coming soon</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
