import type { HazardEvent } from "@shared";
import { formatTimestamp } from "../../lib/format";

export function EventTable({ events }: { events: HazardEvent[] }) {
  return (
    <div className="industrial-panel overflow-hidden">
      <div className="border-b border-line px-5 py-4">
        <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">Event Logs</div>
        <div className="mt-1 text-sm text-slate-300">Operational incidents, trigger sources, and automated actions.</div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-slate-950/45 text-left text-xs uppercase tracking-[0.18em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Values</th>
              <th className="px-4 py-3">Confidence</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {events.map((event) => (
              <tr key={event.id} className="bg-panel/70">
                <td className="px-4 py-3 text-slate-300">{formatTimestamp(event.timestamp)}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-100">{event.title}</div>
                  <div className="text-xs text-slate-400">{event.type}</div>
                </td>
                <td className="px-4 py-3 text-slate-300">{event.triggerSource}</td>
                <td className="px-4 py-3 text-slate-300">
                  Gas {Math.round(event.sensorValues.gasPpm)} ppm • VOC {Math.round(event.sensorValues.vocIndex)}
                </td>
                <td className="px-4 py-3 text-slate-300">{Math.round(event.confidenceScore * 100)}%</td>
                <td className="px-4 py-3 text-slate-300">{event.actionTaken}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
