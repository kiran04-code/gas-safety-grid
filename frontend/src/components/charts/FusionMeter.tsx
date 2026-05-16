import type { NodeSnapshot } from "@shared";

export function FusionMeter({ node }: { node?: NodeSnapshot }) {
  const metrics = [
    { label: "Gas", value: Math.min(1, (node?.telemetry.gasPpm ?? 0) / 500), color: "bg-hazard-warning" },
    { label: "Acoustic", value: node?.telemetry.acousticScore ?? 0, color: "bg-neon" },
    { label: "Fire", value: node?.telemetry.flameDetected ? 1 : 0.12, color: "bg-hazard-emergency" },
    { label: "ACTC", value: node?.telemetry.actcCorrelation ?? 0, color: "bg-accent" }
  ];

  return (
    <div className="industrial-panel p-5">
      <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">ACTC Sensor Fusion</div>
      <div className="mt-4 space-y-4">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="mb-2 flex justify-between text-sm text-slate-300">
              <span>{metric.label}</span>
              <span>{Math.round(metric.value * 100)}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-950">
              <div className={`h-3 rounded-full ${metric.color}`} style={{ width: `${Math.max(6, metric.value * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
