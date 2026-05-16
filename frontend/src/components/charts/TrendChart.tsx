import type { AnalyticsSeries } from "@shared";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export function TrendChart({ title, data, mode }: { title: string; data?: AnalyticsSeries; mode: "gas" | "environment" | "confidence" }) {
  const chartData =
    mode === "confidence"
      ? (data?.confidenceTrend ?? [])
      : mode === "environment"
        ? (data?.environmentTrend ?? [])
        : (data?.gasTrend ?? []);

  return (
    <div className="industrial-panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-[0.28em] text-slate-400">{title}</div>
        <div className="text-xs text-slate-500">{data?.range ?? "live"}</div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="#173241" strokeDasharray="4 4" />
            <XAxis dataKey="timestamp" hide />
            <YAxis stroke="#6b8794" />
            <Tooltip />
            <Legend />
            {mode === "gas" && (
              <>
                <Line type="monotone" dataKey="gasPpm" stroke="#facc15" strokeWidth={2.5} dot={false} name="Gas PPM" />
                <Line type="monotone" dataKey="vocIndex" stroke="#5be7ff" strokeWidth={2} dot={false} name="VOC" />
              </>
            )}
            {mode === "environment" && (
              <>
                <Line type="monotone" dataKey="temperatureC" stroke="#fb923c" strokeWidth={2.5} dot={false} name="Temperature C" />
                <Line type="monotone" dataKey="humidity" stroke="#5be7ff" strokeWidth={2} dot={false} name="Humidity" />
                <Line type="monotone" dataKey="vocIndex" stroke="#80ffb5" strokeWidth={2} dot={false} name="VOC" />
              </>
            )}
            {mode === "confidence" && (
              <Line type="monotone" dataKey="score" stroke="#ef4444" strokeWidth={2.5} dot={false} name="Confidence" />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
