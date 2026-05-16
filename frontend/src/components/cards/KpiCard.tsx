import type { ReactNode } from "react";

export function KpiCard({
  label,
  value,
  hint,
  icon
}: {
  label: string;
  value: string;
  hint: string;
  icon: ReactNode;
}) {
  return (
    <div className="industrial-panel rounded-3xl px-4 py-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">{label}</div>
          <div className="mt-2 font-display text-3xl font-bold text-slate-100">{value}</div>
        </div>
        <div className="rounded-2xl border border-line bg-panelAlt p-2 text-neon">{icon}</div>
      </div>
      <div className="mt-3 text-sm text-slate-300">{hint}</div>
    </div>
  );
}

