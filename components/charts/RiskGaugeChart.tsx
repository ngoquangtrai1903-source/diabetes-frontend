import { RISK_STYLES, type RiskLevel } from "@/lib/risk";

interface RiskGaugeChartProps {
  probability: number;
  riskLevel: RiskLevel;
}

const CENTER_X = 100;
const CENTER_Y = 100;
const RADIUS = 84;
const STROKE_WIDTH = 16;
const RISK_SCALE: Array<{ level: RiskLevel; label: string }> = [
  { level: "low", label: "Low" },
  { level: "medium", label: "Moderate" },
  { level: "high", label: "High" },
];

// Points run along the upper half-circle: fraction 0 is the left end, 1 is the right end.
function pointOnArc(fraction: number) {
  const angle = Math.PI * (1 - fraction);
  return {
    x: CENTER_X + RADIUS * Math.cos(angle),
    y: CENTER_Y - RADIUS * Math.sin(angle),
  };
}

function arcPath(fromFraction: number, toFraction: number): string {
  const start = pointOnArc(fromFraction);
  const end = pointOnArc(toFraction);
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`;
}

export function RiskGaugeChart({ probability, riskLevel }: RiskGaugeChartProps) {
  const clampedFraction = Math.min(Math.max(probability, 0), 1);
  const percentLabel = Math.round(clampedFraction * 100);
  const riskStyle = RISK_STYLES[riskLevel];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-64">
        <svg
          viewBox="0 0 200 110"
          className="w-full overflow-visible"
          role="img"
          aria-label={`Estimated probability ${percentLabel}%, ${riskStyle.label}`}
        >
          <path
            d={arcPath(0, 1)}
            stroke="#e2e8f0"
            strokeWidth={STROKE_WIDTH}
            fill="none"
            strokeLinecap="round"
          />
          {clampedFraction > 0 && (
            <path
              d={arcPath(0, clampedFraction)}
              stroke={riskStyle.hex}
              strokeWidth={STROKE_WIDTH}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </svg>
        <p className="absolute inset-x-0 bottom-0 text-center text-3xl font-bold tabular-nums text-slate-900">
          {percentLabel}%
        </p>
      </div>

      <ul className="mt-6 grid w-full grid-cols-3 gap-2 text-center text-sm">
        {RISK_SCALE.map((segment) => {
          const isActive = segment.level === riskLevel;
          return (
            <li
              key={segment.level}
              aria-current={isActive ? "true" : undefined}
              className={isActive ? "font-semibold text-slate-900" : "text-slate-500"}
            >
              {segment.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
