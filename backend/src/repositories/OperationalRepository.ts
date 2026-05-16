import type {
  AnalyticsSeries,
  DashboardBootstrap,
  DeviceCommand,
  HazardEvent,
  NodeHealth,
  NodeSnapshot,
  SystemStatusSummary,
  ZoneSummary
} from "@actc/shared";

export interface OperationalRepository {
  getDashboardBootstrap(): Promise<DashboardBootstrap>;
  getNodes(): Promise<NodeSnapshot[]>;
  getNode(nodeId: string): Promise<NodeSnapshot | undefined>;
  getZones(): Promise<ZoneSummary[]>;
  getEvents(limit?: number): Promise<HazardEvent[]>;
  getAnalytics(range: AnalyticsSeries["range"], nodeId?: string): Promise<AnalyticsSeries>;
  saveNodeSnapshot(snapshot: NodeSnapshot): Promise<void>;
  saveNodeHealth(health: NodeHealth): Promise<void>;
  saveEvent(event: HazardEvent): Promise<void>;
  saveCommand(command: DeviceCommand): Promise<void>;
  updateSystemStatus(status: SystemStatusSummary): Promise<void>;
  getSystemStatus(): Promise<SystemStatusSummary>;
}

