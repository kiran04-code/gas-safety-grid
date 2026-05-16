import type { DeviceCommand, NodeSnapshot } from "@shared";
import { useMutation } from "@tanstack/react-query";
import { BellRing, OctagonX, RotateCcw, Shield } from "lucide-react";
import { issueEmergencyCommand } from "../../api/dashboard";

const actions = [
  { action: "trigger_alarm", label: "Trigger Alarm", icon: BellRing, tone: "border-red-500/30 bg-red-500/10 text-red-200" },
  { action: "shutdown_solenoid", label: "Shutdown Valve", icon: OctagonX, tone: "border-orange-500/30 bg-orange-500/10 text-orange-100" },
  { action: "reset_device", label: "Reset Device", icon: RotateCcw, tone: "border-cyan-500/30 bg-cyan-500/10 text-cyan-100" },
  { action: "override_emergency", label: "Emergency Override", icon: Shield, tone: "border-yellow-500/30 bg-yellow-500/10 text-yellow-100" }
] as const;

export function EmergencyControls({ node }: { node?: NodeSnapshot }) {
  const mutation = useMutation({
    mutationFn: (command: Omit<DeviceCommand, "commandId" | "issuedAt" | "issuedBy">) => issueEmergencyCommand(command)
  });

  return (
    <div className="industrial-panel p-5">
      <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">Emergency Controls</div>
      <div className="mt-1 text-sm text-slate-300">
        {node ? `Prepared for ${node.label}` : "Select a node to arm manual control dispatch."}
      </div>

      <div className="mt-4 grid gap-3">
        {actions.map(({ action, label, icon: Icon, tone }) => (
          <button
            key={action}
            type="button"
            disabled={!node || mutation.isPending}
            onClick={() => {
              if (!node) {
                return;
              }
              mutation.mutate({
                siteId: node.siteId,
                zoneId: node.zoneId,
                nodeId: node.nodeId,
                action
              });
            }}
            className={`rounded-2xl border px-4 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${tone}`}
          >
            <div className="flex items-center gap-3">
              <Icon className="h-4 w-4" />
              <span className="font-display text-base font-semibold uppercase tracking-[0.12em]">{label}</span>
            </div>
          </button>
        ))}
      </div>

      {mutation.data && (
        <div className="mt-4 rounded-2xl border border-neon/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-50">
          Command queued: {mutation.data.action} for {mutation.data.nodeId}
        </div>
      )}
    </div>
  );
}
