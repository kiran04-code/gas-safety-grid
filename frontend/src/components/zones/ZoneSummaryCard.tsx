import type { ZoneSummary } from "@shared";
import clsx from "clsx";

export function ZoneSummaryCard({
  zone,
  active,
  onClick
}: {
  zone: ZoneSummary;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "rounded-2xl border px-4 py-4 text-left transition",
        active
          ? "border-neon bg-cyan-500/10 shadow-glow"
          : "border-line bg-panel/75 hover:border-cyan-400/30 hover:bg-panelAlt"
      )}
    >
      <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{zone.label}</div>
      <div className="mt-2 font-display text-2xl font-semibold text-slate-100">{zone.nodeCount} Nodes</div>
      <div className="mt-1 text-sm text-slate-300">
        Avg hazard {Math.round(zone.averageHazardScore)} • Critical {zone.criticalNodes}
      </div>
    </button>
  );
}
