import { useState } from "react";
import { BarChart3, Activity } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface MetricPoint {
  time: string;
  latency: number;
  cpu: number;
  memory: number;
}

const services = ["core-compute-cluster", "edge-router-01", "db-replica-tokyo", "vector-index-main", "agent-executor-v4"];

const generateMockData = (): MetricPoint[] => {
  const points: MetricPoint[] = [];
  for (let i = 0; i < 24; i++) {
    const hour = String(i).padStart(2, "0");
    points.push({
      time: `${hour}:00`,
      latency: Math.round(5 + Math.random() * 20),
      cpu: Math.round(20 + Math.random() * 60),
      memory: Math.round(40 + Math.random() * 45),
    });
  }
  return points;
};

const timeRanges = ["1h", "6h", "24h", "7d"];

export default function MetricsPage() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [selectedRange, setSelectedRange] = useState("24h");
  const [data] = useState(generateMockData);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Metrics</h2>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="bg-[#0D0D0D] border border-white/5 rounded-xl px-3 py-1.5 text-xs font-sans text-white focus:outline-none focus:border-white/10"
          >
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="flex items-center gap-1 bg-[#0D0D0D] border border-white/5 rounded-lg p-0.5 text-xs font-sans font-medium">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-sans font-medium transition-all ${
                  selectedRange === range
                    ? "bg-[#181818] text-white border border-white/5"
                    : "text-[#6F6F6F] hover:text-white"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-6">
            <Activity size={13} className="text-purple-400" />
            <span className="text-xs font-sans font-medium text-[#A0A0A0]">Latency (ms) — {selectedService}</span>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="time" stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                <YAxis stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0D0D0D", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", fontSize: "12px" }}
                  labelStyle={{ color: "#A0A0A0" }}
                />
                <Legend wrapperStyle={{ fontSize: "10px", color: "#A0A0A0" }} />
                <Line type="monotone" dataKey="latency" stroke="#a855f7" strokeWidth={1.5} dot={false} name="Latency (ms)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-6">
              <Activity size={13} className="text-emerald-400" />
              <span className="text-xs font-sans font-medium text-[#A0A0A0]">CPU Usage (%)</span>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                  <XAxis dataKey="time" stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0D0D0D", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", fontSize: "12px" }}
                    labelStyle={{ color: "#A0A0A0" }}
                  />
                  <Line type="monotone" dataKey="cpu" stroke="#34d399" strokeWidth={1.5} dot={false} name="CPU %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-6">
              <Activity size={13} className="text-blue-400" />
              <span className="text-xs font-sans font-medium text-[#A0A0A0]">Memory Usage (%)</span>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                  <XAxis dataKey="time" stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#6F6F6F" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0D0D0D", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", fontSize: "12px" }}
                    labelStyle={{ color: "#A0A0A0" }}
                  />
                  <Line type="monotone" dataKey="memory" stroke="#60a5fa" strokeWidth={1.5} dot={false} name="Memory %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
