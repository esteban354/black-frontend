import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { TrendingDown, TrendingUp, Activity, Brain, Zap, Clock } from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const incidentTrend = [
  { day: "May 25", total: 14, critical: 2, warning: 8, info: 4 },
  { day: "May 26", total: 11, critical: 1, warning: 6, info: 4 },
  { day: "May 27", total: 18, critical: 3, warning: 9, info: 6 },
  { day: "May 28", total: 9,  critical: 1, warning: 5, info: 3 },
  { day: "May 29", total: 7,  critical: 0, warning: 4, info: 3 },
  { day: "May 30", total: 13, critical: 2, warning: 7, info: 4 },
  { day: "May 31", total: 6,  critical: 1, warning: 3, info: 2 },
];

const mttrData = [
  { day: "May 25", mttr: 22.4 },
  { day: "May 26", mttr: 18.1 },
  { day: "May 27", mttr: 25.7 },
  { day: "May 28", mttr: 14.2 },
  { day: "May 29", mttr: 11.8 },
  { day: "May 30", mttr: 16.5 },
  { day: "May 31", mttr: 9.3 },
];

const topServices = [
  { name: "Apache Kafka", incidents: 28 },
  { name: "PostgreSQL", incidents: 22 },
  { name: "Eluxar Backend", incidents: 17 },
  { name: "AI Service", incidents: 9 },
  { name: "Redis Cache", incidents: 5 },
  { name: "Eluxar Frontend", incidents: 3 },
];

const severityDist = [
  { name: "Critical", value: 10, color: "#EF4444" },
  { name: "Warning",  value: 42, color: "#EAB308" },
  { name: "Info",     value: 26, color: "#3B82F6" },
];

const agentPerf = [
  { agent: "Detector", accuracy: 99, speed: 95, volume: 100 },
  { agent: "Diagnosticador", accuracy: 97, speed: 82, volume: 94 },
  { agent: "Planificador", accuracy: 96, speed: 78, volume: 93 },
  { agent: "Ejecutor", accuracy: 98, speed: 71, volume: 77 },
  { agent: "Redactor", accuracy: 99, speed: 60, volume: 66 },
];

const topActions = [
  { action: "Container scale-out", count: 34 },
  { action: "Service restart", count: 28 },
  { action: "Config update", count: 19 },
  { action: "Connection pool tune", count: 14 },
  { action: "Cache invalidation", count: 11 },
  { action: "DB index rebuild", count: 8 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg px-3 py-2 text-xs" style={{ background: "#0F172A", border: "1px solid #334155", color: "#F8FAFC" }}>
        <div style={{ color: "#94A3B8" }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} style={{ color: p.color }}>{p.name || p.dataKey}: {typeof p.value === "number" ? p.value.toFixed(1) : p.value}</div>
        ))}
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border p-5 ${className}`} style={{ background: "#1E293B", borderColor: "#334155" }}>
      {children}
    </div>
  );
}

function CardTitle({ icon: Icon, color, children }: { icon: any; color: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Icon className="w-4 h-4" style={{ color }} />
      <h3 className="text-sm font-semibold" style={{ color: "#F8FAFC" }}>{children}</h3>
    </div>
  );
}

export function Analytics() {
  const totalIncidents = incidentTrend.reduce((s, d) => s + d.total, 0);
  const avgMttr = (mttrData.reduce((s, d) => s + d.mttr, 0) / mttrData.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Analytics</h1>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            Advanced insights · Last 7 days
          </p>
        </div>
        <div className="flex gap-2">
          {["7d", "30d", "90d"].map((r, i) => (
            <button
              key={r}
              className="text-xs px-3 py-1.5 rounded-lg border transition-colors"
              style={i === 0
                ? { background: "rgba(59,130,246,0.15)", color: "#3B82F6", borderColor: "rgba(59,130,246,0.3)" }
                : { color: "#94A3B8", borderColor: "#334155" }
              }
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Incidents", value: String(totalIncidents), icon: Activity, color: "#3B82F6", delta: "-18%", up: false },
          { label: "Avg MTTR", value: `${avgMttr}m`, icon: Clock, color: "#EAB308", delta: "-32%", up: false },
          { label: "AI Accuracy", value: "97.3%", icon: Brain, color: "#A78BFA", delta: "+0.8%", up: true },
          { label: "Auto-Resolved", value: "76%", icon: Zap, color: "#22C55E", delta: "+11%", up: true },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <div className="flex items-start justify-between mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${kpi.color}20` }}>
                <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
              </div>
              <span className="text-xs flex items-center gap-0.5" style={{ color: kpi.up ? "#22C55E" : "#22C55E" }}>
                {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.delta}
              </span>
            </div>
            <div className="text-2xl font-bold" style={{ color: "#F8FAFC" }}>{kpi.value}</div>
            <div className="text-[11px] mt-0.5" style={{ color: "#94A3B8" }}>{kpi.label}</div>
          </Card>
        ))}
      </div>

      {/* Incident Trend */}
      <Card>
        <CardTitle icon={Activity} color="#3B82F6">Incident Trend — Last 7 Days</CardTitle>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={incidentTrend} margin={{ top: 5, right: 10, bottom: 5, left: -15 }}>
            <defs>
              <linearGradient id="gcrit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gwarn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EAB308" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EAB308" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ginfo" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 10 }} tickLine={false} />
            <YAxis tick={{ fill: "#475569", fontSize: 10 }} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
            <Area type="monotone" dataKey="critical" name="Critical" stroke="#EF4444" strokeWidth={2} fill="url(#gcrit)" stackId="1" />
            <Area type="monotone" dataKey="warning" name="Warning" stroke="#EAB308" strokeWidth={2} fill="url(#gwarn)" stackId="1" />
            <Area type="monotone" dataKey="info" name="Info" stroke="#3B82F6" strokeWidth={2} fill="url(#ginfo)" stackId="1" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* MTTR */}
        <Card>
          <CardTitle icon={Clock} color="#EAB308">MTTR Trend (minutes)</CardTitle>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={mttrData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="mttr" name="MTTR" stroke="#EAB308" strokeWidth={2} dot={{ fill: "#EAB308", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Severity Distribution */}
        <Card>
          <CardTitle icon={Activity} color="#EF4444">Severity Distribution</CardTitle>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={severityDist} cx="50%" cy="50%" outerRadius={60} dataKey="value" labelLine={false} label={renderCustomLabel}>
                  {severityDist.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {severityDist.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                    <span style={{ color: "#94A3B8" }}>{d.name}</span>
                  </div>
                  <span className="font-semibold" style={{ color: d.color }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Top Actions */}
        <Card>
          <CardTitle icon={Zap} color="#22C55E">Most Executed Actions</CardTitle>
          <div className="space-y-2">
            {topActions.map((a, i) => (
              <div key={a.action}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: "#94A3B8" }}>{a.action}</span>
                  <span style={{ color: "#F8FAFC" }}>{a.count}</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: "#0F172A" }}>
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${(a.count / topActions[0].count) * 100}%`,
                      background: i === 0 ? "#22C55E" : i === 1 ? "#3B82F6" : "#475569",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Top Services */}
        <Card>
          <CardTitle icon={Activity} color="#3B82F6">Most Problematic Services</CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topServices} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#475569", fontSize: 10 }} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: "#94A3B8", fontSize: 10 }} tickLine={false} width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="incidents" name="Incidents" radius={[0, 4, 4, 0]} maxBarSize={14}>
                {topServices.map((_, i) => (
                  <Cell key={i} fill={i === 0 ? "#EF4444" : i === 1 ? "#EAB308" : "#3B82F6"} opacity={1 - i * 0.1} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* AI Agent Performance */}
        <Card>
          <CardTitle icon={Brain} color="#A78BFA">AI Agent Performance</CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={agentPerf} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="agent" tick={{ fill: "#94A3B8", fontSize: 10 }} />
              <Radar name="Accuracy" dataKey="accuracy" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.2} />
              <Radar name="Speed" dataKey="speed" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} />
              <Radar name="Volume" dataKey="volume" stroke="#22C55E" fill="#22C55E" fillOpacity={0.2} />
              <Legend wrapperStyle={{ fontSize: 10, color: "#94A3B8" }} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
