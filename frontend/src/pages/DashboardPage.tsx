import { useDeferredValue, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, Flame, ShieldAlert, Waves } from "lucide-react";
import {
  fetchAnalytics,
  fetchDashboardBootstrap,
  selectTopHazardNode
} from "../api/dashboard";
import { AlertBanner } from "../components/alerts/AlertBanner";
import { KpiCard } from "../components/cards/KpiCard";
import { ConfidenceGauge } from "../components/charts/ConfidenceGauge";
import { FusionMeter } from "../components/charts/FusionMeter";
import { TrendChart } from "../components/charts/TrendChart";
import { EmergencyControls } from "../components/controls/EmergencyControls";
import { EventTable } from "../components/events/EventTable";
import { AppShell } from "../components/layout/AppShell";
import { NodeCard } from "../components/nodes/NodeCard";
import { SystemStatusBar } from "../components/system/SystemStatusBar";
import { ZoneSummaryCard } from "../components/zones/ZoneSummaryCard";
import { useRealtimeFeed } from "../hooks/useRealtimeFeed";
import { useDashboardStore } from "../store/dashboardStore";

const ranges = ["live", "1h", "24h", "7d"] as const;

export function DashboardPage() {
  useRealtimeFeed();

  const {
    nodes,
    events,
    zones,
    systemStatus,
    selectedZone,
    selectedNodeId,
    search,
    range,
    bootstrap,
    setRange,
    setSearch,
    setSelectedZone,
    setSelectedNodeId
  } = useDashboardStore();

  const bootstrapQuery = useQuery({
    queryKey: ["bootstrap"],
    queryFn: fetchDashboardBootstrap
  });

  useEffect(() => {
    if (bootstrapQuery.data) {
      bootstrap(bootstrapQuery.data);
    }
  }, [bootstrap, bootstrapQuery.data]);

  const selectedNode =
    nodes.find((node) => node.nodeId === selectedNodeId) ??
    selectTopHazardNode(nodes);

  const deferredSearch = useDeferredValue(search);

  const filteredNodes = useMemo(() => {
    return nodes.filter((node) => {
      const matchesZone =
        selectedZone === "all" || node.zoneId === selectedZone;
      const matchesSearch =
        !deferredSearch ||
        `${node.label} ${node.nodeId} ${node.zoneId}`
          .toLowerCase()
          .includes(deferredSearch.toLowerCase());
      return matchesZone && matchesSearch;
    });
  }, [deferredSearch, nodes, selectedZone]);

  const analyticsQuery = useQuery({
    queryKey: ["analytics", range, selectedNode?.nodeId],
    queryFn: () => fetchAnalytics(range, selectedNode?.nodeId)
  });

  const criticalCount = nodes.filter(
    (node) =>
      node.hazardLevel === "critical" || node.hazardLevel === "emergency"
  ).length;

  const avgConfidence =
    nodes.length > 0
      ? Math.round(
          (nodes.reduce(
            (sum, node) => sum + node.telemetry.confidenceScore,
            0
          ) /
            nodes.length) *
            100
        )
      : 0;

  return (
    <AppShell>
      <SystemStatusBar status={systemStatus} />
      <AlertBanner nodes={nodes} />

      <section className="mb-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Connected Nodes"
          value={String(nodes.length)}
          hint="ESP32-S3 edge devices streaming to the operational grid."
          icon={<Activity className="h-5 w-5" />}
        />
        <KpiCard
          label="Critical Hazards"
          value={String(criticalCount)}
          hint="Zones requiring immediate action or operator escalation."
          icon={<ShieldAlert className="h-5 w-5" />}
        />
        <KpiCard
          label="Gas Leak Confidence"
          value={`${avgConfidence}%`}
          hint="Average ACTC hazard confidence across the live site fleet."
          icon={<Waves className="h-5 w-5" />}
        />
        <KpiCard
          label="Fire Detection"
          value={nodes.some((node) => node.fireDetected) ? "Active" : "Clear"}
          hint="Flame sensor event stream and temperature jump detection."
          icon={<Flame className="h-5 w-5" />}
        />
      </section>

      <section className="industrial-panel mb-5 px-4 py-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-1 flex-col gap-3 md:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search node, zone, or label"
              className="w-full rounded-2xl border border-line bg-slate-950/40 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 md:max-w-sm"
            />
            <select
              value={selectedZone}
              onChange={(event) => setSelectedZone(event.target.value)}
              className="rounded-2xl border border-line bg-slate-950/40 px-4 py-3 text-slate-100 outline-none"
            >
              <option value="all">All Zones</option>
              {zones.map((zone) => (
                <option key={zone.zoneId} value={zone.zoneId}>
                  {zone.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {ranges.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                  range === item
                    ? "bg-neon text-slate-950"
                    : "border border-line bg-panelAlt text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            {zones.map((zone) => (
              <ZoneSummaryCard
                key={zone.zoneId}
                zone={zone}
                active={selectedZone === zone.zoneId}
                onClick={() =>
                  setSelectedZone(
                    selectedZone === zone.zoneId ? "all" : zone.zoneId
                  )
                }
              />
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredNodes.map((node) => (
              <NodeCard
                key={node.nodeId}
                node={node}
                active={selectedNode?.nodeId === node.nodeId}
                onClick={() => setSelectedNodeId(node.nodeId)}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <ConfidenceGauge node={selectedNode} />
          <FusionMeter node={selectedNode} />
          <EmergencyControls node={selectedNode} />
        </div>
      </section>

      <section className="mb-5 grid gap-4 xl:grid-cols-3">
        <TrendChart
          title="Gas and VOC Trend"
          data={analyticsQuery.data}
          mode="gas"
        />
        <TrendChart
          title="ACTC Confidence Trend"
          data={analyticsQuery.data}
          mode="confidence"
        />
        <TrendChart
          title="Environmental History"
          data={analyticsQuery.data}
          mode="environment"
        />
      </section>

      <EventTable events={events} />
    </AppShell>
  );
}
