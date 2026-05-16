import type { NodeSnapshot } from "@shared";
import { toPercent } from "../../lib/format";

export function ConfidenceGauge({ node }: { node?: NodeSnapshot }) {
  const score = node?.telemetry.confidenceScore ?? 0;
  const dashOffset = 251.2 - 251.2 * score;

  return (
    <div className="industrial-panel p-5">
      <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">Hazard Probability Meter</div>
      <div className="mt-4 flex items-center justify-center">
        <svg width="220" height="140" viewBox="0 0 220 140">
          <path d="M30 110 A80 80 0 0 1 190 110" fill="none" stroke="#173241" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M30 110 A80 80 0 0 1 190 110"
            fill="none"
            stroke={score > 0.8 ? "#ef4444" : score > 0.6 ? "#fb923c" : score > 0.4 ? "#facc15" : "#4ade80"}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="251.2"
            strokeDashoffset={dashOffset}
          />
          <text x="110" y="88" textAnchor="middle" className="fill-slate-100 text-3xl font-bold">
            {toPercent(score)}
          </text>
          <text x="110" y="108" textAnchor="middle" className="fill-slate-400 text-xs uppercase tracking-[0.28em]">
            Fusion Confidence
          </text>
        </svg>
      </div>
    </div>
  );
}
