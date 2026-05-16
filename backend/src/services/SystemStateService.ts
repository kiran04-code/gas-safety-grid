import type {
  DashboardBootstrap,
  DeviceCommand,
  HazardEvent,
  NodeHealth,
  NodeSnapshot,
  SystemStatusSummary
} from "@actc/shared";
import type { OperationalRepository } from "../repositories/OperationalRepository.js";
import { AlertEngine } from "./AlertEngine.js";

export class SystemStateService {
  constructor(
    private readonly repository: OperationalRepository,
    private readonly alertEngine: AlertEngine
  ) {}

  getBootstrap(): Promise<DashboardBootstrap> {
    return this.repository.getDashboardBootstrap();
  }

  getNodes(): Promise<NodeSnapshot[]> {
    return this.repository.getNodes();
  }

  getZones() {
    return this.repository.getZones();
  }

  getEvents(limit?: number) {
    return this.repository.getEvents(limit);
  }

  getAnalytics(range: "live" | "1h" | "24h" | "7d", nodeId?: string) {
    return this.repository.getAnalytics(range, nodeId);
  }

  getSystemStatus(): Promise<SystemStatusSummary> {
    return this.repository.getSystemStatus();
  }

  async ingestSnapshot(snapshot: NodeSnapshot): Promise<{ snapshot: NodeSnapshot; event: HazardEvent | null }> {
    const evaluated = this.alertEngine.evaluate(snapshot);
    await this.repository.saveNodeSnapshot(evaluated);
    const event = this.alertEngine.maybeCreateEvent(evaluated);
    if (event) {
      await this.repository.saveEvent(event);
    }
    return { snapshot: evaluated, event };
  }

  saveNodeHealth(health: NodeHealth) {
    return this.repository.saveNodeHealth(health);
  }

  saveCommand(command: DeviceCommand) {
    return this.repository.saveCommand(command);
  }

  updateSystemStatus(status: SystemStatusSummary) {
    return this.repository.updateSystemStatus(status);
  }
}

