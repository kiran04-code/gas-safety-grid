import type { ReactNode } from "react";
import type { NodeSnapshot } from "@shared";
import { Flame, Gauge, RadioTower, Waves } from "lucide-react";
import clsx from "clsx";
import { toPercent } from "../../lib/format";

const levelStyles: Record<string, string> = {
  normal: "border-hazard-normal/30 bg-hazard-normal/10 text-hazard-normal",
  warning: "border-hazard-warning/30 bg-hazard-warning/10 text-hazard-warning",
  critical: "border-hazard-critical/30 bg-hazard-critical/10 text-hazard-critical",
  emergency: "border-hazard-emergency/30 bg-hazard-emergency/10 text-hazard-emergency"
};

export function NodeCard({
  node,
  active,
  onClick
}: {
  node: NodeSnapshot;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "rounded-3xl border p-4 text-left transition",
        active
          ? "border-neon bg-cyan-500/8 shadow-glow"
          : "border-line bg-panel/80 hover:border-cyan-400/30 hover:bg-panelAlt"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display text-xl font-semibold text-slate-100">{node.label}</div>
          <div className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">
            {node.zoneId} | {node.nodeId}
          </div>
        </div>
        <span
          className={clsx(
            "rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em]",
            levelStyles[node.hazardLevel]
          )}
        >
          {node.hazardLevel}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-200">
        <Metric
          icon={<Gauge className="h-4 w-4" />}
          label="Gas"
          value={`${Math.round(node.telemetry.gasPpm)} ppm`}
        />
        <Metric
          icon={<Waves className="h-4 w-4" />}
          label="ACTC"
          value={toPercent(node.telemetry.actcCorrelation)}
        />
        <Metric
          icon={<Flame className="h-4 w-4" />}
          label="Fire"
          value={node.fireDetected ? "Detected" : "Clear"}
        />
        <Metric
          icon={<RadioTower className="h-4 w-4" />}
          label="Signal"
          value={`${node.health.signalStrength} dBm`}
        />
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-slate-400">
          <span>Confidence</span>
          <span>{toPercent(node.telemetry.confidenceScore)}</span>
        </div>
        <div className="h-2 rounded-full bg-slate-900">
          <div
            className={clsx(
              "h-2 rounded-full",
              node.hazardLevel === "emergency"
                ? "bg-hazard-emergency"
                : node.hazardLevel === "critical"
                  ? "bg-hazard-critical"
                  : node.hazardLevel === "warning"
                    ? "bg-hazard-warning"
                    : "bg-hazard-normal"
            )}
            style={{ width: `${Math.max(4, node.telemetry.confidenceScore * 100)}%` }}
          />
        </div>
      </div>
    </button>
  );
}

function Metric({
  icon,
  label,
  value
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-slate-950/35 px-3 py-2">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span className="text-xs uppercase tracking-[0.18em]">{label}</span>
      </div>
      <div className="mt-2 font-display text-lg font-semibold text-slate-100">{value}</div>
    </div>
  );
}
