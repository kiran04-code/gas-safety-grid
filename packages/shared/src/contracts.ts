import { z } from "zod";

export const hazardLevels = ["normal", "warning", "critical", "emergency"] as const;
export type HazardLevel = (typeof hazardLevels)[number];

export const systemStatuses = ["online", "degraded", "offline", "syncing"] as const;
export type SystemStatus = (typeof systemStatuses)[number];

export const sensorHealthStatuses = ["healthy", "fault", "offline", "calibrating"] as const;
export type SensorHealthStatus = (typeof sensorHealthStatuses)[number];

export const userRoles = ["viewer", "operator", "admin"] as const;
export type UserRole = (typeof userRoles)[number];

export const actuatorStatuses = ["open", "closed", "triggered", "idle"] as const;
export type ActuatorStatus = (typeof actuatorStatuses)[number];

export const telemetryPointSchema = z.object({
  timestamp: z.string(),
  gasPpm: z.number(),
  acousticScore: z.number(),
  acousticLeakDetected: z.boolean(),
  flameDetected: z.boolean(),
  temperatureC: z.number(),
  humidity: z.number(),
  vocIndex: z.number(),
  pressureHpa: z.number(),
  confidenceScore: z.number(),
  actcCorrelation: z.number()
});

export type TelemetryPoint = z.infer<typeof telemetryPointSchema>;

export const nodeHealthSchema = z.object({
  nodeId: z.string(),
  zoneId: z.string(),
  siteId: z.string(),
  status: z.enum(systemStatuses),
  batteryLevel: z.number().min(0).max(100).optional(),
  signalStrength: z.number(),
  lastSeenAt: z.string(),
  firmwareVersion: z.string(),
  mqttConnected: z.boolean(),
  edgeAiActive: z.boolean(),
  sensors: z.array(
    z.object({
      sensor: z.string(),
      health: z.enum(sensorHealthStatuses)
    })
  )
});

export type NodeHealth = z.infer<typeof nodeHealthSchema>;

export const nodeSnapshotSchema = z.object({
  nodeId: z.string(),
  zoneId: z.string(),
  siteId: z.string(),
  label: z.string(),
  hazardLevel: z.enum(hazardLevels),
  hazardScore: z.number(),
  gasLeakDetected: z.boolean(),
  fireDetected: z.boolean(),
  alarmStatus: z.enum(actuatorStatuses),
  solenoidStatus: z.enum(actuatorStatuses),
  telemetry: telemetryPointSchema,
  health: nodeHealthSchema
});

export type NodeSnapshot = z.infer<typeof nodeSnapshotSchema>;

export const zoneSummarySchema = z.object({
  zoneId: z.string(),
  siteId: z.string(),
  label: z.string(),
  nodeCount: z.number(),
  criticalNodes: z.number(),
  averageHazardScore: z.number(),
  highestHazardLevel: z.enum(hazardLevels)
});

export type ZoneSummary = z.infer<typeof zoneSummarySchema>;

export const systemStatusSchema = z.object({
  backend: z.enum(systemStatuses),
  mqttBroker: z.enum(systemStatuses),
  cloudSync: z.enum(systemStatuses),
  commandQueueDepth: z.number(),
  connectedNodes: z.number(),
  activeAlerts: z.number(),
  updatedAt: z.string()
});

export type SystemStatusSummary = z.infer<typeof systemStatusSchema>;

export const eventTypes = [
  "gas_leak",
  "acoustic_anomaly",
  "fire_detected",
  "environmental_threshold",
  "node_offline",
  "manual_command",
  "system_warning"
] as const;

export type EventType = (typeof eventTypes)[number];

export const hazardEventSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  type: z.enum(eventTypes),
  siteId: z.string(),
  zoneId: z.string(),
  nodeId: z.string(),
  title: z.string(),
  description: z.string(),
  hazardLevel: z.enum(hazardLevels),
  triggerSource: z.string(),
  confidenceScore: z.number(),
  actionTaken: z.string(),
  sensorValues: telemetryPointSchema
});

export type HazardEvent = z.infer<typeof hazardEventSchema>;

export const commandActions = ["trigger_alarm", "shutdown_solenoid", "reset_device", "override_emergency"] as const;
export type CommandAction = (typeof commandActions)[number];

export const deviceCommandSchema = z.object({
  commandId: z.string(),
  siteId: z.string(),
  zoneId: z.string(),
  nodeId: z.string(),
  action: z.enum(commandActions),
  issuedBy: z.string(),
  issuedAt: z.string(),
  reason: z.string().optional()
});

export type DeviceCommand = z.infer<typeof deviceCommandSchema>;

export const dashboardBootstrapSchema = z.object({
  systemStatus: systemStatusSchema,
  zones: z.array(zoneSummarySchema),
  nodes: z.array(nodeSnapshotSchema),
  events: z.array(hazardEventSchema)
});

export type DashboardBootstrap = z.infer<typeof dashboardBootstrapSchema>;

export const analyticsSeriesSchema = z.object({
  range: z.enum(["live", "1h", "24h", "7d"]),
  gasTrend: z.array(telemetryPointSchema),
  confidenceTrend: z.array(
    z.object({
      timestamp: z.string(),
      score: z.number()
    })
  ),
  environmentTrend: z.array(
    z.object({
      timestamp: z.string(),
      temperatureC: z.number(),
      humidity: z.number(),
      vocIndex: z.number()
    })
  )
});

export type AnalyticsSeries = z.infer<typeof analyticsSeriesSchema>;

