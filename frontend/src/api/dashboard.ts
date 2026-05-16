import type { AnalyticsSeries, DashboardBootstrap, DeviceCommand, NodeSnapshot } from "@shared";
import { apiGet, apiPost } from "../lib/http";

export function fetchDashboardBootstrap() {
  return apiGet<DashboardBootstrap>("/dashboard/bootstrap");
}

export function fetchAnalytics(range: AnalyticsSeries["range"], nodeId?: string) {
  const query = new URLSearchParams({ range });
  if (nodeId) {
    query.set("nodeId", nodeId);
  }
  return apiGet<AnalyticsSeries>(`/analytics?${query.toString()}`);
}

export function issueEmergencyCommand(command: Omit<DeviceCommand, "commandId" | "issuedAt" | "issuedBy">) {
  return apiPost<DeviceCommand>("/commands", command, true);
}

export function selectTopHazardNode(nodes: NodeSnapshot[]) {
  return [...nodes].sort((a, b) => b.hazardScore - a.hazardScore)[0];
}
