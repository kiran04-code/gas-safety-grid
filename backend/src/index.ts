import http from "node:http";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";
import { createOperationalRepository } from "./repositories/RepositoryFactory.js";
import { AlertEngine } from "./services/AlertEngine.js";
import { CommandService } from "./services/CommandService.js";
import { MockTelemetryService } from "./services/MockTelemetryService.js";
import { MqttBridgeService } from "./services/mqtt/MqttBridgeService.js";
import { SocketGateway } from "./services/SocketGateway.js";
import { SystemStateService } from "./services/SystemStateService.js";

const repository = createOperationalRepository();
const alertEngine = new AlertEngine();
const systemState = new SystemStateService(repository, alertEngine);
const socketGateway = new SocketGateway();
const mqttBridge = new MqttBridgeService(systemState, socketGateway);
const commandService = new CommandService(systemState, mqttBridge);
const app = createApp(systemState, commandService);
const server = http.createServer(app);

socketGateway.io.attach(server, {
  cors: {
    origin: "*"
  }
});
socketGateway.registerConnectionHandler(() => systemState.getBootstrap());

mqttBridge.connect();

if (env.ENABLE_MOCK_STREAM) {
  new MockTelemetryService(systemState, socketGateway).start();
}

server.listen(env.PORT, () => {
  logger.info(`ACTC backend listening on port ${env.PORT}`);
});
