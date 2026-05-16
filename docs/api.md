# MQTT and WebSocket Contract

## MQTT Topic Structure

- `actc/{siteId}/{zoneId}/{nodeId}/telemetry`
- `actc/{siteId}/{zoneId}/{nodeId}/health`
- `actc/{siteId}/{zoneId}/{nodeId}/alert`
- `actc/{siteId}/{zoneId}/{nodeId}/edge/fft`
- `actc/{siteId}/{zoneId}/{nodeId}/command/request`
- `actc/{siteId}/{zoneId}/{nodeId}/command/ack`

## Telemetry Message Domains

- Gas concentration from `MQ-2`
- Acoustic leakage signature and FFT-derived leak score from `INMP441`
- Temperature, humidity, VOC, and pressure from `BME680`
- Flame detection state
- ACTC correlation score
- Hazard confidence score
- Node health and firmware heartbeat

## WebSocket Event Flow

- `dashboard:bootstrap`
  - Initial hydrate of nodes, zones, events, and system status
- `telemetry:snapshot`
  - Latest normalized node snapshot
- `hazard:update`
  - Hazard-state fanout after ACTC fusion evaluation
- `node:health`
  - Connectivity and sensor-health updates
- `event:created`
  - Event log stream for alarms and anomalies
- `system:status`
  - Backend, broker, cloud-sync, and command queue health
- `command:ack`
  - Manual control acknowledgement or queue status

## Database Schema Notes

### `nodes`

- `siteId`
- `zoneId`
- `nodeId`
- `label`
- `firmwareVersion`
- `installMetadata`

### `telemetry_snapshots`

- `nodeId`
- `timestamp`
- `gasPpm`
- `acousticScore`
- `temperatureC`
- `humidity`
- `vocIndex`
- `pressureHpa`
- `confidenceScore`
- `actcCorrelation`
- `hazardLevel`

### `hazard_events`

- `id`
- `timestamp`
- `type`
- `siteId`
- `zoneId`
- `nodeId`
- `triggerSource`
- `confidenceScore`
- `actionTaken`
- `sensorValues`

### `command_logs`

- `commandId`
- `issuedAt`
- `issuedBy`
- `action`
- `nodeId`
- `ackStatus`

