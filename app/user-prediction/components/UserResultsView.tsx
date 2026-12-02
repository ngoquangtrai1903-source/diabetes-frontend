import { EnhancedResultsDisplay } from "@/components/EnhancedResultsDisplay";
import type { PredictionResults } from "../types";

interface UserResultsViewProps {
  results: PredictionResults;
  onReset: () => void;
}

export function UserResultsView({ results, onReset }: UserResultsViewProps) {
  const isHighRisk = results.riskLevel === "high";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <EnhancedResultsDisplay
        results={{
          probability: results.probability,
          conclusion: isHighRisk ? "DƯƠNG TÍNH" : "ÂM TÍNH",
          riskLevel: results.riskLevel,
          impacts: results.impacts,
          aiAdvice: results.aiAdvice || "Không có lời khuyên từ AI. Vui lòng thử lại.",
        }}
        onReset={onReset}
        isDoctorMode={false}
      />
    </div>
  );
}
