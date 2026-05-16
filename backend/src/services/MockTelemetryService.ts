import type { NodeSnapshot } from "@actc/shared";
import type { SystemStateService } from "./SystemStateService.js";
import type { SocketGateway } from "./SocketGateway.js";

export class MockTelemetryService {
  private timer?: NodeJS.Timeout;

  constructor(
    private readonly systemState: SystemStateService,
    private readonly socketGateway: SocketGateway
  ) {}

  start() {
    this.stop();
    this.timer = setInterval(async () => {
      const nodes = await this.systemState.getNodes();
      const updates = nodes.map((node) => this.nextSnapshot(node));

      for (const update of updates) {
        const { snapshot, event } = await this.systemState.ingestSnapshot(update);
        this.socketGateway.emitSnapshot(snapshot);
        if (event) {
          this.socketGateway.emitEvent(event);
        }
      }

      const currentStatus = await this.systemState.getSystemStatus();
      this.socketGateway.emitSystemStatus({
        ...currentStatus,
        mqttBroker: "online",
        backend: "online",
        cloudSync: "syncing",
        connectedNodes: updates.length,
        activeAlerts: updates.filter((item) => item.hazardLevel !== "normal").length,
        updatedAt: new Date().toISOString()
      });
    }, 2500);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  private nextSnapshot(node: NodeSnapshot): NodeSnapshot {
    const gasSpike = Math.random() > 0.85 ? 120 : 0;
    const flameDetected = Math.random() > 0.975;
    const acousticScore = Number(Math.min(1, Math.max(0.1, node.telemetry.acousticScore + (Math.random() - 0.5) * 0.18)).toFixed(3));
    const actcCorrelation = Number(Math.min(1, Math.max(0.15, node.telemetry.actcCorrelation + (Math.random() - 0.45) * 0.15 + gasSpike / 600)).toFixed(3));
    const gasPpm = Number(Math.max(80, node.telemetry.gasPpm + (Math.random() - 0.35) * 35 + gasSpike).toFixed(2));
    const confidenceScore = Number(Math.min(1, 0.3 + gasPpm / 450 + actcCorrelation * 0.15).toFixed(3));

    return {
      ...node,
      telemetry: {
        timestamp: new Date().toISOString(),
        gasPpm,
        acousticScore,
        acousticLeakDetected: acousticScore > 0.62,
        flameDetected,
        temperatureC: Number((node.telemetry.temperatureC + (Math.random() - 0.45) * 1.6 + (flameDetected ? 5 : 0)).toFixed(2)),
        humidity: Number(Math.max(20, Math.min(90, node.telemetry.humidity + (Math.random() - 0.5) * 2)).toFixed(2)),
        vocIndex: Number(Math.max(40, node.telemetry.vocIndex + (Math.random() - 0.4) * 20 + gasSpike / 6).toFixed(2)),
        pressureHpa: Number((1002 + Math.random() * 6).toFixed(2)),
        confidenceScore,
        actcCorrelation
      },
      health: {
        ...node.health,
        lastSeenAt: new Date().toISOString(),
        signalStrength: Math.round(-52 - Math.random() * 12)
      }
    };
  }
}

