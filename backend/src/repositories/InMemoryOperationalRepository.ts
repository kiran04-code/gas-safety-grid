import { randomUUID } from "node:crypto";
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
import { hazardLevels } from "@actc/shared";
import type { OperationalRepository } from "./OperationalRepository.js";

function nowIso(offsetMinutes = 0): string {
  return new Date(Date.now() + offsetMinutes * 60_000).toISOString();
}

function buildSeedNode(siteId: string, zoneId: string, nodeId: string, label: string): NodeSnapshot {
  const hazardScore = Number((40 + Math.random() * 20).toFixed(2));
  return {
    siteId,
    zoneId,
    nodeId,
    label,
    hazardLevel: "warning",
    hazardScore,
    gasLeakDetected: false,
    fireDetected: false,
    alarmStatus: "idle",
    solenoidStatus: "open",
    telemetry: {
      timestamp: nowIso(),
      gasPpm: 180 + Math.random() * 30,
      acousticScore: 0.24 + Math.random() * 0.2,
      acousticLeakDetected: false,
      flameDetected: false,
      temperatureC: 29 + Math.random() * 2,
      humidity: 58 + Math.random() * 8,
      vocIndex: 120 + Math.random() * 30,
      pressureHpa: 1004 + Math.random() * 4,
      confidenceScore: 0.45 + Math.random() * 0.2,
      actcCorrelation: 0.4 + Math.random() * 0.15
    },
    health: {
      nodeId,
      zoneId,
      siteId,
      status: "online",
      batteryLevel: 100,
      signalStrength: -58,
      lastSeenAt: nowIso(),
      firmwareVersion: "v1.0.0",
      mqttConnected: true,
      edgeAiActive: true,
      sensors: [
        { sensor: "mq-2", health: "healthy" },
        { sensor: "inmp441", health: "healthy" },
        { sensor: "bme680", health: "healthy" },
        { sensor: "flame", health: "healthy" }
      ]
    }
  };
}

export class InMemoryOperationalRepository implements OperationalRepository {
  private readonly nodes = new Map<string, NodeSnapshot>();
  private readonly events: HazardEvent[] = [];
  private readonly commands: DeviceCommand[] = [];
  private systemStatus: SystemStatusSummary;

  constructor(private readonly siteId: string) {
    [
      buildSeedNode(siteId, "zone-a", "node-a1", "Compressor Bay A1"),
      buildSeedNode(siteId, "zone-a", "node-a2", "Compressor Bay A2"),
      buildSeedNode(siteId, "zone-b", "node-b1", "Storage Corridor B1"),
      buildSeedNode(siteId, "zone-c", "node-c1", "Valve Cluster C1")
    ].forEach((node) => this.nodes.set(node.nodeId, node));

    this.systemStatus = {
      backend: "online",
      mqttBroker: "degraded",
      cloudSync: "syncing",
      commandQueueDepth: 0,
      connectedNodes: this.nodes.size,
      activeAlerts: 0,
      updatedAt: nowIso()
    };

    this.events.push({
      id: randomUUID(),
      timestamp: nowIso(-4),
      type: "system_warning",
      siteId,
      zoneId: "zone-a",
      nodeId: "node-a2",
      title: "Elevated methane trend detected",
      description: "ACTC correlation trending upward with moderate acoustic anomaly.",
      hazardLevel: "warning",
      triggerSource: "edge_ai_fusion",
      confidenceScore: 0.62,
      actionTaken: "Operator notification queued",
      sensorValues: this.nodes.get("node-a2")!.telemetry
    });
  }

  async getDashboardBootstrap(): Promise<DashboardBootstrap> {
    return {
      systemStatus: this.systemStatus,
      zones: await this.getZones(),
      nodes: await this.getNodes(),
      events: await this.getEvents(20)
    };
  }

  async getNodes(): Promise<NodeSnapshot[]> {
    return [...this.nodes.values()].sort((a, b) => a.zoneId.localeCompare(b.zoneId));
  }

  async getNode(nodeId: string): Promise<NodeSnapshot | undefined> {
    return this.nodes.get(nodeId);
  }

  async getZones(): Promise<ZoneSummary[]> {
    const grouped = new Map<string, NodeSnapshot[]>();
    for (const node of this.nodes.values()) {
      const existing = grouped.get(node.zoneId) ?? [];
      existing.push(node);
      grouped.set(node.zoneId, existing);
    }

    return [...grouped.entries()].map(([zoneId, nodes]) => {
      const averageHazardScore =
        nodes.reduce((sum, item) => sum + item.hazardScore, 0) / nodes.length;
      const highestHazardLevel = hazardLevels[
        Math.max(...nodes.map((item) => hazardLevels.indexOf(item.hazardLevel)))
      ];

      return {
        zoneId,
        siteId: this.siteId,
        label: zoneId.replace("-", " ").toUpperCase(),
        nodeCount: nodes.length,
        criticalNodes: nodes.filter((item) => item.hazardLevel === "critical" || item.hazardLevel === "emergency").length,
        averageHazardScore: Number(averageHazardScore.toFixed(2)),
        highestHazardLevel
      };
    });
  }

  async getEvents(limit = 50): Promise<HazardEvent[]> {
    return [...this.events]
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .slice(0, limit);
  }

  async getAnalytics(range: AnalyticsSeries["range"], nodeId?: string): Promise<AnalyticsSeries> {
    const node = nodeId ? this.nodes.get(nodeId) : [...this.nodes.values()][0];
    const gasTrend = Array.from({ length: range === "7d" ? 28 : range === "24h" ? 24 : range === "1h" ? 12 : 16 })
      .map((_, index) => {
        const gasPpm = 150 + Math.random() * 140;
        const confidenceScore = Math.min(1, 0.35 + gasPpm / 400);
        return {
          timestamp: nowIso(-index * (range === "7d" ? 360 : range === "24h" ? 60 : 5)),
          gasPpm,
          acousticScore: 0.2 + Math.random() * 0.5,
          acousticLeakDetected: Math.random() > 0.88,
          flameDetected: Math.random() > 0.97,
          temperatureC: 27 + Math.random() * 8,
          humidity: 42 + Math.random() * 20,
          vocIndex: 90 + Math.random() * 100,
          pressureHpa: 1003 + Math.random() * 6,
          confidenceScore,
          actcCorrelation: 0.3 + Math.random() * 0.55
        };
      })
      .reverse();

    return {
      range,
      gasTrend,
      confidenceTrend: gasTrend.map((point) => ({
        timestamp: point.timestamp,
        score: point.confidenceScore
      })),
      environmentTrend: gasTrend.map((point) => ({
        timestamp: point.timestamp,
        temperatureC: point.temperatureC,
        humidity: point.humidity,
        vocIndex: point.vocIndex
      }))
    };
  }

  async saveNodeSnapshot(snapshot: NodeSnapshot): Promise<void> {
    this.nodes.set(snapshot.nodeId, snapshot);
  }

  async saveNodeHealth(health: NodeHealth): Promise<void> {
    const current = this.nodes.get(health.nodeId);
    if (!current) {
      return;
    }

    this.nodes.set(health.nodeId, {
      ...current,
      health
    });
  }

  async saveEvent(event: HazardEvent): Promise<void> {
    this.events.unshift(event);
    this.systemStatus = {
      ...this.systemStatus,
      activeAlerts: this.events.filter((item) => item.hazardLevel !== "normal").length,
      updatedAt: nowIso()
    };
  }

  async saveCommand(command: DeviceCommand): Promise<void> {
    this.commands.unshift(command);
    this.systemStatus = {
      ...this.systemStatus,
      commandQueueDepth: this.commands.length,
      updatedAt: nowIso()
    };
  }

  async updateSystemStatus(status: SystemStatusSummary): Promise<void> {
    this.systemStatus = status;
  }

  async getSystemStatus(): Promise<SystemStatusSummary> {
    return this.systemStatus;
  }
}

