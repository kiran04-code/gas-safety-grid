# ACTC Gas Safety Grid

Production-grade industrial IoT dashboard framework for the project:
`ACTC Gas Safety Grid - Intelligent Fire & Gas Leakage Prevention System using Edge AI + AWS IoT`

This repository prioritizes:

- A scalable React + TypeScript industrial dashboard
- A Node.js + TypeScript real-time backend
- MQTT and WebSocket telemetry pipelines
- Shared contracts for multi-node industrial safety monitoring
- Database abstractions ready for MongoDB now and DynamoDB/Timestream later

## Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion, Socket.IO Client, Zustand, TanStack Query
- Backend: Node.js, TypeScript, Express, Socket.IO, MQTT.js, JWT, Zod, Pino
- Shared: Typed telemetry, alerts, command contracts, MQTT topics, dashboard schemas
- Data: MongoDB-first repository abstraction with future DynamoDB/Timestream adapters

## Workspace Layout

- `frontend/` industrial dashboard shell and UI system
- `backend/` REST API, MQTT bridge, alert engine, WebSocket gateway
- `packages/shared/` typed domain contracts and message schemas
- `docs/` system architecture, API, deployment, MQTT and WebSocket design

## Core Dashboard Capabilities

- Real-time hazard monitoring across zones and nodes
- Gas, fire, acoustic leak, VOC, temperature, and humidity telemetry
- ACTC confidence and sensor-fusion visualization
- Event logs and emergency command dispatch
- Node health, backend health, broker status, and cloud sync panels
- Responsive demo-ready industrial design

## Recommended Libraries

- State management: `zustand` for real-time UI state, `@tanstack/react-query` for API caching
- Realtime transport: `socket.io` end-to-end for dashboard streaming, MQTT.js in backend bridge
- Charts: `recharts` for operational dashboards and time-series
- Validation: `zod` across shared payload boundaries
- Auth: JWT with role-based guards
- Logging: `pino` and `pino-http`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

3. Optional container stack:

```bash
docker compose up --build
```

## Future Cloud Path

The codebase is structured so AWS IoT Core, Timestream, DynamoDB, Lambda, and CloudWatch can be integrated without rewriting the dashboard contract model.

See [docs/architecture.md](/e:/SY-2/EDI/docs/architecture.md) for the full framework design.

