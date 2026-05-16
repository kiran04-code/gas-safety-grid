import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-surface bg-grid bg-[size:36px_36px]">
      <div className="mx-auto max-w-[1600px] px-4 py-5 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 flex flex-col gap-4 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-panel via-panelAlt to-panel px-5 py-5 shadow-glow lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="industrial-chip mb-3 inline-flex">Edge AI + MQTT + ACTC Fusion</div>
            <h1 className="font-display text-3xl font-bold uppercase tracking-[0.18em] text-slate-100 md:text-4xl">
              ACTC Gas Safety Grid
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300 md:text-base">
              Intelligent fire and gas leakage prevention system for industrial safety zones using acoustic-chemical temporal correlation.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <StatPill label="Transport" value="Socket.IO + MQTT" />
            <StatPill label="Nodes" value="Multi-Zone" />
            <StatPill label="Mode" value="Realtime Ops" />
          </div>
        </motion.div>

        {children}
      </div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-slate-950/45 px-4 py-3 text-right">
      <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{label}</div>
      <div className="mt-1 font-display text-lg font-semibold text-neon">{value}</div>
    </div>
  );
}

