# Framework Blueprint

## Suggested Folder Structure

```text
frontend/
  src/
    api/
    components/
      alerts/
      cards/
      charts/
      controls/
      layout/
      nodes/
      system/
      zones/
    hooks/
    lib/
    pages/
    store/
    styles/
backend/
  src/
    config/
    lib/
    middleware/
    repositories/
    routes/
      v1/
    services/
      mqtt/
packages/
  shared/
    src/
docs/
```

## Component Hierarchy

- `DashboardPage`
- `AppShell`
- `SystemStatusBar`
- `AlertBanner`
- `KpiCard[]`
- `ZoneSummaryCard[]`
- `NodeCard[]`
- `ConfidenceGauge`
- `FusionMeter`
- `EmergencyControls`
- `TrendChart[]`
- `EventTable`

## Real-Time Pipeline

1. Edge device publishes telemetry to MQTT.
2. `MqttBridgeService` normalizes inbound payloads.
3. `AlertEngine` computes hazard level and actuator intent.
4. `SystemStateService` persists latest snapshots and event records.
5. `SocketGateway` emits live updates to dashboard clients.
6. React store updates node cards, alert banners, and charts.
7. Operators publish emergency commands through REST to MQTT command topics.

## API Design

### Auth

- `POST /api/v1/auth/login`

### Dashboard

- `GET /api/v1/dashboard/bootstrap`

### Operations

- `GET /api/v1/health`
- `GET /api/v1/nodes`
- `GET /api/v1/nodes/zones`
- `GET /api/v1/events?limit=25`
- `GET /api/v1/analytics?range=live|1h|24h|7d&nodeId=node-a1`
- `POST /api/v1/commands`

### Command Payload

```json
{
  "siteId": "actc-hq",
  "zoneId": "zone-a",
  "nodeId": "node-a1",
  "action": "shutdown_solenoid",
  "reason": "Manual operator intervention"
}
```

## Deployment Strategy

- Frontend: Vite build served by Nginx
- Backend: Node container with Express and Socket.IO
- Broker: Mosquitto during local and edge-lab stages
- Database: MongoDB now, adapter switch later
- Reverse proxy: TLS termination and auth boundary
- CI/CD: install, typecheck, build, containerize, deploy

## CI/CD Preparation

- Add GitHub Actions or GitLab CI for:
  - `npm install`
  - `npm run typecheck`
  - `npm run build`
  - Docker image build and tag
- Add environment promotion strategy:
  - `dev`
  - `staging`
  - `production`
- Introduce secrets for JWT, broker credentials, and TLS certificates through the deployment platform rather than `.env` files.

