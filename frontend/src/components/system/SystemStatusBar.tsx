import type { SystemStatusSummary } from "@shared";
import { Activity, Cloud, Cpu, Radio, ShieldAlert } from "lucide-react";
import clsx from "clsx";

const statusStyles: Record<string, string> = {
  online: "bg-hazard-normal",
  degraded: "bg-hazard-warning",
  offline: "bg-hazard-emergency",
  syncing: "bg-neon"
};

export function SystemStatusBar({ status }: { status?: SystemStatusSummary }) {
  const items = [
    { label: "Backend", value: status?.backend ?? "offline", icon: Activity },
    { label: "MQTT Broker", value: status?.mqttBroker ?? "offline", icon: Radio },
    { label: "Cloud Sync", value: status?.cloudSync ?? "offline", icon: Cloud },
    { label: "Connected Nodes", value: String(status?.connectedNodes ?? 0), icon: Cpu },
    { label: "Active Alerts", value: String(status?.activeAlerts ?? 0), icon: ShieldAlert }
  ];

  return (
    <div className="industrial-panel mb-5 grid gap-3 px-4 py-4 md:grid-cols-2 xl:grid-cols-5">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-center gap-3 rounded-2xl bg-slate-950/35 px-4 py-3">
          <div className="rounded-xl border border-line bg-panelAlt p-2">
            <Icon className="h-4 w-4 text-neon" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400">{label}</div>
            <div className="mt-1 flex items-center gap-2">
              <span
                className={clsx(
                  "status-dot shadow-lg",
                  statusStyles[value] ?? "bg-neon"
                )}
              />
              <span className="font-display text-base font-semibold uppercase tracking-[0.12em] text-slate-100">
                {value}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
