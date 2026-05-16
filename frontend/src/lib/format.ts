export function formatTimestamp(value: string): string {
  return new Date(value).toLocaleString();
}

export function toPercent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function toHazardColor(level: string): string {
  switch (level) {
    case "emergency":
      return "text-hazard-emergency";
    case "critical":
      return "text-hazard-critical";
    case "warning":
      return "text-hazard-warning";
    default:
      return "text-hazard-normal";
  }
}

