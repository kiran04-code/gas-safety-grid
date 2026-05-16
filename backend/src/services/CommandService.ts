import { randomUUID } from "node:crypto";
import type { DeviceCommand } from "@actc/shared";
import type { SystemStateService } from "./SystemStateService.js";
import type { MqttBridgeService } from "./mqtt/MqttBridgeService.js";

export class CommandService {
  constructor(
    private readonly systemState: SystemStateService,
    private readonly mqttBridge: MqttBridgeService
  ) {}

  async issueCommand(input: Omit<DeviceCommand, "commandId" | "issuedAt">): Promise<DeviceCommand> {
    const command: DeviceCommand = {
      ...input,
      commandId: randomUUID(),
      issuedAt: new Date().toISOString()
    };

    await this.systemState.saveCommand(command);
    await this.mqttBridge.publishCommand(command);

    return command;
  }
}

