import { randomUUID } from "node:crypto";
import type { HazardEvent, NodeSnapshot } from "@actc/shared";

export class AlertEngine {
  evaluate(snapshot: NodeSnapshot): NodeSnapshot {
    const gasRisk = Math.min(1, snapshot.telemetry.gasPpm / 500);
    const fireRisk = snapshot.telemetry.flameDetected ? 1 : 0;
    const acousticRisk = snapshot.telemetry.acousticScore;
    const actcRisk = snapshot.telemetry.actcCorrelation;

    const hazardScore = Number(
      ((gasRisk * 0.35 + fireRisk * 0.3 + acousticRisk * 0.15 + actcRisk * 0.2) * 100).toFixed(2)
    );

    const fireDetected = fireRisk > 0.8;
    const gasLeakDetected = gasRisk > 0.6 || (gasRisk > 0.45 && actcRisk > 0.55);

    let hazardLevel: NodeSnapshot["hazardLevel"] = "normal";
    if (hazardScore >= 85 || fireDetected) {
      hazardLevel = "emergency";
    } else if (hazardScore >= 70) {
      hazardLevel = "critical";
    } else if (hazardScore >= 45) {
      hazardLevel = "warning";
    }

    return {
      ...snapshot,
      hazardLevel,
      hazardScore,
      gasLeakDetected,
      fireDetected,
      alarmStatus: fireDetected || hazardLevel === "emergency" ? "triggered" : "idle",
      solenoidStatus: gasLeakDetected ? "closed" : "open"
    };
  }

  maybeCreateEvent(snapshot: NodeSnapshot): HazardEvent | null {
    if (snapshot.hazardLevel === "normal") {
      return null;
    }

    return {
      id: randomUUID(),
      timestamp: snapshot.telemetry.timestamp,
      type: snapshot.fireDetected
        ? "fire_detected"
        : snapshot.gasLeakDetected
          ? "gas_leak"
          : "acoustic_anomaly",
      siteId: snapshot.siteId,
      zoneId: snapshot.zoneId,
      nodeId: snapshot.nodeId,
      title: `${snapshot.label} ${snapshot.hazardLevel.toUpperCase()} alert`,
      description: "ACTC fusion engine identified a multi-sensor hazard escalation.",
      hazardLevel: snapshot.hazardLevel,
      triggerSource: "actc_fusion_engine",
      confidenceScore: snapshot.telemetry.confidenceScore,
      actionTaken:
        snapshot.hazardLevel === "emergency"
          ? "Alarm triggered and solenoid shutdown prepared"
          : "Operator review requested",
      sensorValues: snapshot.telemetry
    };
  }
}

