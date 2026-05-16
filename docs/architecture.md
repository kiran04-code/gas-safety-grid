# ACTC Gas Safety Grid Architecture

## 1. System Objective

Build an industrial-grade web platform that ingests telemetry from ESP32-S3 field nodes and turns gas, acoustic, fire, and environmental signals into real-time hazard intelligence and emergency response workflows.

## 2. High-Level Architecture

```text
ESP32-S3 Nodes
  -> MQTT topics (telemetry, health, alerts, commands/ack)
  -> Backend MQTT Bridge
      -> Alert Engine / ACTC Fusion Evaluation
      -> Data Persistence Abstraction
      -> Socket.IO Realtime Gateway
      -> REST API Layer
          -> React Dashboard
```

## 3. Frontend Architecture

- React + TypeScript + Vite
- Tailwind-based industrial design system
- Feature-sliced structure:
  - `features/dashboard`
  - `features/nodes`
  - `features/events`
  - `features/controls`
  - `features/auth`
- Global state:
  - Zustand for realtime telemetry cache and active UI filters
  - TanStack Query for REST resources and history queries
- Transport:
  - Socket.IO client for live snapshots, events, and health streams
  - REST for historical analytics, auth, and config

## 4. Backend Architecture

- Express API gateway
- Socket.IO server for low-latency dashboard delivery
- MQTT service for broker subscription and command publication
- Alert engine for hazard inference, escalation levels, and action generation
- Device health service for online/offline state, latency, and heartbeat validation
- Repository abstraction for telemetry, logs, zones, and nodes
- JWT auth with role-aware control endpoints

## 5. Data Flow

1. ESP32 publishes telemetry and device heartbeat via MQTT.
2. Backend MQTT bridge validates and normalizes payloads.
3. Alert engine computes hazard state and confidence.
4. Repository layer stores snapshots, events, and trend points.
5. Socket.IO gateway broadcasts:
   - latest zone snapshot
   - node health changes
   - alert banners
   - event log updates
6. Frontend store updates live cards, gauges, charts, and banners.

## 6. MQTT Topic Strategy

- `actc/{siteId}/{zoneId}/{nodeId}/telemetry`
- `actc/{siteId}/{zoneId}/{nodeId}/health`
- `actc/{siteId}/{zoneId}/{nodeId}/alert`
- `actc/{siteId}/{zoneId}/{nodeId}/command/ack`
- `actc/{siteId}/{zoneId}/{nodeId}/command/request`
- `actc/{siteId}/{zoneId}/{nodeId}/edge/fft`

## 7. WebSocket Event Strategy

- `dashboard:bootstrap`
- `telemetry:snapshot`
- `telemetry:history`
- `hazard:update`
- `event:created`
- `node:health`
- `system:status`
- `command:ack`

## 8. REST API Domains

- `/api/v1/auth`
- `/api/v1/health`
- `/api/v1/dashboard`
- `/api/v1/nodes`
- `/api/v1/zones`
- `/api/v1/events`
- `/api/v1/commands`
- `/api/v1/analytics`

## 9. Database Design

Logical collections/tables:

- `users`
- `nodes`
- `zones`
- `telemetry_snapshots`
- `telemetry_timeseries`
- `hazard_events`
- `command_logs`
- `system_status`

Abstractions are designed so:

- MongoDB can back flexible documents and operational history first
- DynamoDB can support device state and commands later
- Timestream can absorb high-volume telemetry and analytics later

## 10. Production Readiness

- TLS-ready reverse proxy boundary
- JWT auth and RBAC hooks
- Dockerized frontend and backend services
- Environment-driven adapter selection
- Health endpoints for CI/CD and orchestration probes
- Separation of UI, transport, and persistence concerns

## 11. Recommended Deployment Path

Phase 1:

- React frontend served by Nginx
- Node backend container
- Mosquitto broker
- MongoDB

Phase 2:

- Replace broker path with AWS IoT Core
- Add AWS-managed auth secrets
- Move time-series analytics to Timestream
- Push alarms and audit logs into CloudWatch/EventBridge

