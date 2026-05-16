import type {
  DashboardBootstrap,
  HazardEvent,
  NodeHealth,
  NodeSnapshot,
  SystemStatusSummary
} from "@shared";
import { create } from "zustand";

type TimeRange = "live" | "1h" | "24h" | "7d";

interface DashboardState {
  systemStatus?: SystemStatusSummary;
  nodes: NodeSnapshot[];
  events: HazardEvent[];
  zones: DashboardBootstrap["zones"];
  selectedZone: string;
  selectedNodeId?: string;
  search: string;
  range: TimeRange;
  bootstrap: (payload: DashboardBootstrap) => void;
  upsertNode: (node: NodeSnapshot) => void;
  updateHealth: (health: NodeHealth) => void;
  prependEvent: (event: HazardEvent) => void;
  setSystemStatus: (status: SystemStatusSummary) => void;
  setSelectedZone: (zoneId: string) => void;
  setSelectedNodeId: (nodeId?: string) => void;
  setSearch: (value: string) => void;
  setRange: (range: TimeRange) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  nodes: [],
  events: [],
  zones: [],
  selectedZone: "all",
  search: "",
  range: "live",
  bootstrap: (payload) =>
    set({
      nodes: payload.nodes,
      zones: payload.zones,
      systemStatus: payload.systemStatus,
      events: payload.events
    }),
  upsertNode: (node) =>
    set((state) => ({
      nodes: state.nodes.some((item) => item.nodeId === node.nodeId)
        ? state.nodes.map((item) =>
            item.nodeId === node.nodeId ? node : item
          )
        : [node, ...state.nodes]
    })),
  updateHealth: (health) =>
    set((state) => ({
      nodes: state.nodes.map((item) =>
        item.nodeId === health.nodeId
          ? {
              ...item,
              health
            }
          : item
      )
    })),
  prependEvent: (event) =>
    set((state) => ({
      events: [event, ...state.events].slice(0, 50)
    })),
  setSystemStatus: (systemStatus) => set({ systemStatus }),
  setSelectedZone: (selectedZone) => set({ selectedZone }),
  setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
  setSearch: (search) => set({ search }),
  setRange: (range) => set({ range })
}));
