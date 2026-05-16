import { useEffect } from "react";
import { io } from "socket.io-client";
import type { DashboardBootstrap, HazardEvent, NodeHealth, NodeSnapshot, SystemStatusSummary } from "@shared";
import { socketEvents } from "@shared";
import { useDashboardStore } from "../store/dashboardStore";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:8080";

export function useRealtimeFeed() {
  const bootstrap = useDashboardStore((state) => state.bootstrap);
  const upsertNode = useDashboardStore((state) => state.upsertNode);
  const updateHealth = useDashboardStore((state) => state.updateHealth);
  const prependEvent = useDashboardStore((state) => state.prependEvent);
  const setSystemStatus = useDashboardStore((state) => state.setSystemStatus);

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      transports: ["websocket"]
    });

    socket.on(socketEvents.dashboardBootstrap, (payload: DashboardBootstrap) => {
      bootstrap(payload);
    });
    socket.on(socketEvents.telemetrySnapshot, (payload: NodeSnapshot) => {
      upsertNode(payload);
    });
    socket.on(socketEvents.nodeHealth, (payload: NodeHealth) => {
      updateHealth(payload);
    });
    socket.on(socketEvents.eventCreated, (payload: HazardEvent) => {
      prependEvent(payload);
    });
    socket.on(socketEvents.systemStatus, (payload: SystemStatusSummary) => {
      setSystemStatus(payload);
    });

    return () => {
      socket.disconnect();
    };
  }, [bootstrap, prependEvent, setSystemStatus, updateHealth, upsertNode]);
}
