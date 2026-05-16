export const socketEvents = {
  dashboardBootstrap: "dashboard:bootstrap",
  telemetrySnapshot: "telemetry:snapshot",
  telemetryHistory: "telemetry:history",
  hazardUpdate: "hazard:update",
  eventCreated: "event:created",
  nodeHealth: "node:health",
  systemStatus: "system:status",
  commandAck: "command:ack"
} as const;

export type SocketEventName = (typeof socketEvents)[keyof typeof socketEvents];

