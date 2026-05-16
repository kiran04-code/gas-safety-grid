import type { NodeSnapshot } from "@shared";
import { motion } from "framer-motion";
import { Siren, TriangleAlert } from "lucide-react";

export function AlertBanner({ nodes }: { nodes: NodeSnapshot[] }) {
  const severe = nodes.filter((node) => node.hazardLevel === "critical" || node.hazardLevel === "emergency");
  if (!severe.length) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-5 overflow-hidden rounded-2xl border border-red-500/40 bg-gradient-to-r from-red-950/90 via-red-900/80 to-orange-900/80 shadow-danger"
    >
      <div className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-2">
            <Siren className="h-5 w-5 text-red-300" />
          </div>
          <div>
            <div className="font-display text-lg font-bold uppercase tracking-[0.16em] text-red-100">
              Active Hazard Escalation
            </div>
            <div className="text-sm text-red-100/85">
              {severe.length} node{severe.length > 1 ? "s are" : " is"} currently above warning threshold.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {severe.map((node) => (
            <div key={node.nodeId} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-red-50">
              <TriangleAlert className="mr-2 inline h-3.5 w-3.5" />
              {node.label}: {Math.round(node.hazardScore)}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
