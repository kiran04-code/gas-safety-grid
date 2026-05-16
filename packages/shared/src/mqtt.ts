export const mqttTopics = {
  telemetry: "actc/{siteId}/{zoneId}/{nodeId}/telemetry",
  health: "actc/{siteId}/{zoneId}/{nodeId}/health",
  alert: "actc/{siteId}/{zoneId}/{nodeId}/alert",
  edgeFft: "actc/{siteId}/{zoneId}/{nodeId}/edge/fft",
  commandRequest: "actc/{siteId}/{zoneId}/{nodeId}/command/request",
  commandAck: "actc/{siteId}/{zoneId}/{nodeId}/command/ack"
} as const;

export function resolveTopic(
  template: string,
  params: Record<string, string>
): string {
  return Object.entries(params).reduce(
    (topic, [key, value]) => topic.replace(`{${key}}`, value),
    template
  );
}

