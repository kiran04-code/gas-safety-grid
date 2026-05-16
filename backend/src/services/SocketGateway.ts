import { Server } from "socket.io";
import type {
  DashboardBootstrap,
  HazardEvent,
  NodeHealth,
  NodeSnapshot,
  SystemStatusSummary
} from "@actc/shared";
import { socketEvents } from "@actc/shared";

export class SocketGateway {
  readonly io: Server;

  constructor() {
    this.io = new Server({
      cors: {
        origin: "*"
      }
    });
  }

  registerConnectionHandler(onBootstrap: () => Promise<DashboardBootstrap>) {
    this.io.on("connection", async (socket) => {
      const bootstrap = await onBootstrap();
      socket.emit(socketEvents.dashboardBootstrap, bootstrap);
    });
  }

  emitSnapshot(snapshot: NodeSnapshot) {
    this.io.emit(socketEvents.telemetrySnapshot, snapshot);
    this.io.emit(socketEvents.hazardUpdate, snapshot);
  }

  emitEvent(event: HazardEvent) {
    this.io.emit(socketEvents.eventCreated, event);
  }

  emitHealth(health: NodeHealth) {
    this.io.emit(socketEvents.nodeHealth, health);
  }

  emitSystemStatus(status: SystemStatusSummary) {
    this.io.emit(socketEvents.systemStatus, status);
  }

  emitCommandAck(payload: unknown) {
    this.io.emit(socketEvents.commandAck, payload);
  }
}
