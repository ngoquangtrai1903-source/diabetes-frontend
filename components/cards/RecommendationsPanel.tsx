import {
  Apple,
  CalendarCheck,
  Check,
  Droplet,
  Footprints,
  Info,
  Lightbulb,
  Moon,
  Pill,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { Alert } from "@/components/ui/Alert";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

type Priority = "high" | "medium" | "low";

interface AdviceItem {
  text: string;
  icon: LucideIcon;
  priority: Priority;
}

interface AdviceSection {
  title: string;
  items: AdviceItem[];
}

interface ParsedAdvice {
  sections: AdviceSection[];
  hasError: boolean;
}

interface RecommendationsPanelProps {
  aiAdvice: string;
  isDoctorMode?: boolean;
}

const PRIORITY_BADGE: Record<Priority, { label: string; tone: BadgeTone }> = {
  high: { label: "High", tone: "rose" },
  medium: { label: "Medium", tone: "amber" },
  low: { label: "Low", tone: "emerald" },
};

const KEYWORD_ICONS: Array<{ keywords: string[]; icon: LucideIcon }> = [
  { keywords: ["hba1c", "glucose", "blood sugar", "control"], icon: Droplet },
  { keywords: ["bmi", "weight", "activity", "exercise", "minutes"], icon: Footprints },
  { keywords: ["eat", "food", "diet", "eating", "meal"], icon: Apple },
  { keywords: ["test", "month", "monitoring", "regular"], icon: CalendarCheck },
  { keywords: ["stress", "sleep", "social"], icon: Moon },
  { keywords: ["medicine", "medication", "therapy", "insulin"], icon: Pill },
  { keywords: ["doctor", "specialist", "consult", "facility"], icon: Stethoscope },
];

function getIconForText(text: string): LucideIcon {
  const lowerText = text.toLowerCase();
  const match = KEYWORD_ICONS.find(({ keywords }) => keywords.some((keyword) => lowerText.includes(keyword)));
  return match ? match.icon : Check;
}

// Section headers are written in English by the backend prompt.
function getHeaderPriority(text: string): Priority {
  const lowerText = text.toLowerCase();
  if (["dangerous", "emergency", "immediate", "important", "urgent", "risk", "symptoms"].some((k) => lowerText.includes(k))) {
    return "high";
  }
  if (["should", "recommend", "suggest", "need", "please", "goal"].some((k) => lowerText.includes(k))) {
    return "medium";
  }
  return "low";
}

// Body lines are written in Vietnamese by the backend prompt.
function getLinePriority(text: string): Priority {
  const lowerText = text.toLowerCase();
  if (
    ["nguy hiểm", "khẩn cấp", "ngay lập tức", "quan trọng", "cấp cứu", "nguy cơ", "triệu chứng"].some((k) =>
      lowerText.includes(k)
    )
  ) {
    return "high";
  }
  if (["nên", "khuyến nghị", "gợi ý", "cần", "hãy", "mục tiêu"].some((k) => lowerText.includes(k))) {
    return "medium";
  }
  return "low";
}

function parseAdvice(advice: string, isDoctorMode: boolean): ParsedAdvice {
  const fallbackTitle = isDoctorMode ? "Clinical Recommendations" : "Health Advice";

  try {
    const cleanedAdvice = advice.replace(/```markdown/g, "").replace(/```/g, "").trim();
    const sections: AdviceSection[] = [];
    let currentSection: AdviceSection | null = null;

    const lines = cleanedAdvice.split("\n").filter((line) => line.trim().length > 0);

    for (const rawLine of lines) {
      const line = rawLine.trim();

      // Supports "**Header**", "**Header:**" and "**Header:** content" forms.
      const headerMatch = line.match(/^\*\*([^*]+)\*\*(?::|$)/);
      if (headerMatch) {
        if (currentSection) sections.push(currentSection);
        currentSection = { title: headerMatch[1], items: [] };

        const contentAfterHeader = line.replace(/^\*\*([^*]+)\*\*(?::)?\s*/, "");
        if (contentAfterHeader.length > 5) {
          currentSection.items.push({
            text: contentAfterHeader,
            icon: getIconForText(contentAfterHeader),
            priority: getHeaderPriority(contentAfterHeader),
          });
        }
        continue;
      }

      const cleanedText = line
        .replace(/^\*\*/, "")
        .replace(/\*\*:?$/, "")
        .replace(/^[\d.\-*]\s*/, "")
        .replace(/\*\*/g, "")
        .trim();

      if (cleanedText.length > 5) {
        const item: AdviceItem = {
          text: cleanedText,
          icon: getIconForText(cleanedText),
          priority: getLinePriority(cleanedText),
        };

        if (currentSection) {
          currentSection.items.push(item);
        } else {
          if (sections.length === 0) sections.push({ title: fallbackTitle, items: [] });
          sections[0].items.push(item);
        }
      }
    }

    if (currentSection) sections.push(currentSection);

    if (sections.length === 0 || sections.every((section) => section.items.length === 0)) {
      return {
        sections: [{ title: fallbackTitle, items: [{ text: cleanedAdvice, icon: Lightbulb, priority: "medium" }] }],
        hasError: true,
      };
    }

    return { sections, hasError: false };
  } catch (error) {
    console.error("Parse error:", error);
    return {
      sections: [{ title: "AI Advice", items: [{ text: advice, icon: Lightbulb, priority: "medium" }] }],
      hasError: true,
    };
  }
}

export function RecommendationsPanel({ aiAdvice, isDoctorMode = false }: RecommendationsPanelProps) {
  const { sections, hasError } = parseAdvice(aiAdvice, isDoctorMode);
  const hasContent = aiAdvice.trim().length > 0;

  const title = isDoctorMode ? "Clinical recommendations" : "Personalized health advice";
  const description = isDoctorMode
    ? "Evidence-based clinical suggestions generated by AI"
    : "AI analysis based on your health indicators";
  const disclaimer = isDoctorMode
    ? "AI-generated clinical suggestions. Always apply your clinical judgment."
    : "This is AI advice. Always consult a specialist doctor for accurate medical advice.";
  const HeadingIcon = isDoctorMode ? Stethoscope : Lightbulb;

  return (
    <section aria-labelledby="recommendations-heading">
      <Card className="overflow-hidden">
        <div className="flex items-start gap-4 p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <HeadingIcon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 id="recommendations-heading" className="text-base font-semibold text-slate-900">
              {title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{description}</p>
          </div>
        </div>

        <div className="space-y-6 border-t border-slate-200 p-6">
          {hasError && hasContent && (
            <Alert tone="warning">Showing the AI response in simple mode because its format was non-standard.</Alert>
          )}

          {!hasContent ? (
            <p className="py-6 text-center text-sm text-slate-600">No recommendations available.</p>
          ) : (
            sections.map((section, sectionIndex) => (
              <div key={`${section.title}-${sectionIndex}`} className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-semibold text-slate-900">{section.title}</h4>
                  <span className="text-xs font-medium text-slate-500">{section.items.length} items</span>
                </div>
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={`${sectionIndex}-${itemIndex}`}
                      className={cn(
                        "flex gap-4 rounded-xl border border-slate-200 bg-white p-4",
                        item.priority === "high" && "border-l-4 border-l-rose-500",
                        item.priority === "medium" && "border-l-4 border-l-amber-500",
                        item.priority === "low" && "border-l-4 border-l-emerald-500"
                      )}
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <item.icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">
                          {item.text}
                        </p>
                        <Badge tone={PRIORITY_BADGE[item.priority].tone}>
                          Priority: {PRIORITY_BADGE[item.priority].label}
                        </Badge>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">
          <Info className="mt-0.5 size-4 shrink-0 text-slate-500" aria-hidden="true" />
          <p>{disclaimer}</p>
        </div>
      </Card>
    </section>
  );
}
