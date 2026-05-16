import mqtt, { type MqttClient } from "mqtt";
import { mqttTopics, resolveTopic, type DeviceCommand, type NodeHealth, type NodeSnapshot } from "@actc/shared";
import { env } from "../../config/env.js";
import { logger } from "../../lib/logger.js";
import type { SocketGateway } from "../SocketGateway.js";
import type { SystemStateService } from "../SystemStateService.js";

export class MqttBridgeService {
  private client?: MqttClient;

  constructor(
    private readonly systemState: SystemStateService,
    private readonly socketGateway: SocketGateway
  ) {}

  connect() {
    this.client = mqtt.connect(env.MQTT_BROKER_URL, {
      clientId: env.MQTT_CLIENT_ID,
      reconnectPeriod: 5000
    });

    this.client.on("connect", async () => {
      logger.info("Connected to MQTT broker");
      this.client?.subscribe("actc/+/+/+/telemetry");
      this.client?.subscribe("actc/+/+/+/health");

      const status = await this.systemState.getSystemStatus();
      const nextStatus = {
        ...status,
        mqttBroker: "online" as const,
        updatedAt: new Date().toISOString()
      };
      await this.systemState.updateSystemStatus(nextStatus);
      this.socketGateway.emitSystemStatus(nextStatus);
    });

    this.client.on("message", async (topic, payload) => {
      try {
        const data = JSON.parse(payload.toString()) as NodeSnapshot | NodeHealth;

        if (topic.endsWith("/telemetry")) {
          const result = await this.systemState.ingestSnapshot(data as NodeSnapshot);
          this.socketGateway.emitSnapshot(result.snapshot);
          if (result.event) {
            this.socketGateway.emitEvent(result.event);
          }
        }

        if (topic.endsWith("/health")) {
          await this.systemState.saveNodeHealth(data as NodeHealth);
          this.socketGateway.emitHealth(data as NodeHealth);
        }
      } catch (error) {
        logger.error({ error, topic }, "Failed to process MQTT message");
      }
    });

    this.client.on("error", async (error) => {
      logger.error({ error }, "MQTT connection error");
      const status = await this.systemState.getSystemStatus();
      const nextStatus = {
        ...status,
        mqttBroker: "degraded" as const,
        updatedAt: new Date().toISOString()
      };
      await this.systemState.updateSystemStatus(nextStatus);
      this.socketGateway.emitSystemStatus(nextStatus);
    });
  }

  async publishCommand(command: DeviceCommand): Promise<void> {
    const topic = resolveTopic(mqttTopics.commandRequest, {
      siteId: command.siteId,
      zoneId: command.zoneId,
      nodeId: command.nodeId
    });

    const payload = JSON.stringify(command);

    if (!this.client?.connected) {
      logger.warn({ command }, "MQTT unavailable, command stored but not delivered");
      return;
    }

    this.client.publish(topic, payload);
    this.socketGateway.emitCommandAck({
      commandId: command.commandId,
      nodeId: command.nodeId,
      topic,
      status: "queued"
    });
  }
}

