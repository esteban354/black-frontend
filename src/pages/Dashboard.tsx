import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Server, AlertTriangle, CheckCircle, Zap, Clock, Brain,
  TrendingUp, TrendingDown, Activity, ArrowRight, Eye, MoreHorizontal,
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const times = ["14:00","14:05","14:10","14:15","14:20","14:25","14:30","14:35","14:40","14:45","14:50","14:55","15:00","15:05","15:10","15:15","15:20","15:25","15:30","15:35"];

const cpuData = [42,38,55,61,48,52,70,65,59,63,71,68,74,66,58,62,77,72,69,75].map((v, i) => ({ t: times[i], v }));
const memData = [55,58,60,62,59,63,65,68,71,69,73,70,74,72,75,77,76,79,78,80].map((v, i) => ({ t: times[i], v }));
const errData = [0.1,0.2,0.1,0.5,0.3,0.8,2.1,1.4,0.6,0.3,0.2,0.4,1.1,0.7,0.3,0.2,0.1,0.5,0.3,0.2].map((v, i) => ({ t: times[i], v }));
const latData = [45,48,52,49,61,58,120,95,72,63,58,54,89,76,62,57,55,58,60,57].map((v, i) => ({ t: times[i], v }));
const tputData = [1200,1350,1280,1420,1380,1450,980,1100,1320,1400,1450,1380,1150,1250,1380,1420,1460,1390,1410,1430].map((v, i) => ({ t: times[i], v }));

const healthNodes = [
  { id: "eluxar-backend", label: "Eluxar Backend", status: "healthy", cpu: 72, ram: 68, latency: 45, errors: 2 },
  { id: "eluxar-frontend", label: "Eluxar Frontend", status: "healthy", cpu: 31, ram: 42, latency: 28, errors: 0 },
  { id: "postgresql", label: "PostgreSQL", status: "warning", cpu: 84, ram: 79, latency: 92, errors: 7 },
  { id: "redis", label: "Redis", status: "healthy", cpu: 18, ram: 35, latency: 1, errors: 0 },
  { id: "kafka", label: "Kafka", status: "critical", cpu: 95, ram: 91, latency: 380, errors: 43 },
  { id: "ai-service", label: "AI Service", status: "healthy", cpu: 61, ram: 74, latency: 120, errors: 1 },
];

const incidents = [
  { id: "#0471", service: "Kafka", severity: "critical", status: "active", time: "15:28", desc: "Broker partition lag" },
  { id: "#0470", service: "PostgreSQL", severity: "warning", status: "active", time: "15:19", desc: "Slow query pool exhaustion" },
  { id: "#0469", service: "AI Service", severity: "info", status: "resolved", time: "14:52", desc: "Model timeout exceeded" },
  { id: "#0468", service: "Eluxar Backend", severity: "warning", status: "resolved", time: "14:31", desc: "Memory pressure spike" },
  { id: "#0467", service: "Redis", severity: "info", status: "resolved", time: "13:44", desc: "Connection pool near limit" },
];

const agentTimeline = [
  { agent: "Detector", action: "Anomaly detected in Kafka broker", time: "15:28:04", status: "done" },
  { agent: "Diagnosticador", action: "Analyzing partition lag patterns across 3 nodes", time: "15:28:08", status: "done" },
  { agent: "Planificador", action: "Generating remediation plan — consumer rebalancing", time: "15:28:15", status: "active" },
  { agent: "Ejecutor", action: "Pending approval for broker restart sequence", time: "15:28:15", status: "pending" },
  { agent: "Redactor", action: "Awaiting execution to generate incident report", time: "—", status: "idle" },
];

const kpiData = [
  { label: "Monitored Services", value: "247", icon: Server, color: "#3B82F6", trend: "+12", up: true },
  { label: "Active Incidents", value: "3", icon: AlertTriangle, color: "#EF4444", trend: "-2", up: false },
  { label: "Resolved Today", value: "18", icon: CheckCircle, color: "#22C55E", trend: "+5", up: true },
  { label: "Actions Executed", value: "94", icon: Zap, color: "#A78BFA", trend: "+23", up: true },
  { label: "Avg Resolution", value: "4m 12s", icon: Clock, color: "#EAB308", trend: "-38s", up: false },
  { label: "AI Accuracy", value: "97.3%", icon: Brain, color: "#06B6D4", trend: "+0.4%", up: true },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    healthy: "#22C55E", warning: "#EAB308", critical: "#EF4444",
  };
  return (
    <span
      className="inline-block w-2 h-2 rounded-full"
      style={{ background: colors[status] || "#94A3B8" }}
    />
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  const cfg: Record<string, { bg: string; text: string; label: string }> = {
    critical: { bg: "rgba(239,68,68,0.15)", text: "#EF4444", label: "Critical" },
    warning: { bg: "rgba(234,179,8,0.15)", text: "#EAB308", label: "Warning" },
    info: { bg: "rgba(59,130,246,0.15)", text: "#3B82F6", label: "Info" },
  };
  const c = cfg[severity] || cfg.info;
  return (
    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.text }}>
      {c.label}
    </span>
  );
}

function MiniChart({ data, color }: { data: { t: string; v: number }[]; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={50}>
      <AreaChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`g-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} fill={`url(#g-${color.replace("#", "")})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border ${className}`}
      style={{ background: "#1E293B", borderColor: "#334155" }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
      {children}
    </h2>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg px-3 py-2 text-xs" style={{ background: "#0F172A", border: "1px solid #334155", color: "#F8FAFC" }}>
        <div style={{ color: "#94A3B8" }}>{label}</div>
        <div className="font-semibold">{payload[0].value?.toFixed?.(2) ?? payload[0].value}</div>
      </div>
    );
  }
  return null;
};

// ── Main Component ────────────────────────────────────────────────────────────

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>
            Operations Dashboard
          </h1>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            Real-time monitoring · Last update: 2s ago
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1 rounded-full border" style={{ color: "#22C55E", borderColor: "rgba(34,197,94,0.3)", background: "rgba(34,197,94,0.05)" }}>
            ● Live
          </span>
          <button className="text-xs px-3 py-1.5 rounded-lg border" style={{ color: "#94A3B8", borderColor: "#334155" }}>
            Last 1h
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${kpi.color}20` }}
              >
                <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
              </div>
              <span
                className={`text-[10px] font-medium flex items-center gap-0.5`}
                style={{ color: kpi.up ? "#22C55E" : "#EAB308" }}
              >
                {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.trend}
              </span>
            </div>
            <div className="text-2xl font-bold mb-0.5" style={{ color: "#F8FAFC" }}>
              {kpi.value}
            </div>
            <div className="text-[11px]" style={{ color: "#94A3B8" }}>
              {kpi.label}
            </div>
          </Card>
        ))}
      </div>

      {/* Health Map + Incidents */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Global Health Map */}
        <Card className="xl:col-span-3 p-5">
          <SectionTitle>
            <Activity className="w-4 h-4" style={{ color: "#3B82F6" }} />
            Global Infrastructure Health
          </SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {healthNodes.map((node) => {
              const statusColors = {
                healthy: { border: "#22C55E", glow: "rgba(34,197,94,0.08)", badge: "#22C55E", badgeBg: "rgba(34,197,94,0.12)" },
                warning: { border: "#EAB308", glow: "rgba(234,179,8,0.08)", badge: "#EAB308", badgeBg: "rgba(234,179,8,0.12)" },
                critical: { border: "#EF4444", glow: "rgba(239,68,68,0.12)", badge: "#EF4444", badgeBg: "rgba(239,68,68,0.12)" },
              };
              const sc = statusColors[node.status as keyof typeof statusColors];
              return (
                <div
                  key={node.id}
                  className="rounded-xl p-3 border cursor-pointer hover:opacity-90 transition-opacity"
                  style={{ background: sc.glow, borderColor: `${sc.border}40` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: sc.badge }} />
                      <span className="text-[11px] font-semibold" style={{ color: "#F8FAFC" }}>
                        {node.label}
                      </span>
                    </div>
                    <span
                      className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
                      style={{ background: sc.badgeBg, color: sc.badge }}
                    >
                      {node.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px]">
                    <div>
                      <span style={{ color: "#475569" }}>CPU</span>
                      <span className="ml-1 font-medium" style={{ color: node.cpu > 80 ? "#EF4444" : "#94A3B8" }}>
                        {node.cpu}%
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "#475569" }}>RAM</span>
                      <span className="ml-1 font-medium" style={{ color: node.ram > 80 ? "#EF4444" : "#94A3B8" }}>
                        {node.ram}%
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "#475569" }}>Lat</span>
                      <span className="ml-1 font-medium" style={{ color: node.latency > 100 ? "#EAB308" : "#94A3B8" }}>
                        {node.latency}ms
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "#475569" }}>Err</span>
                      <span className="ml-1 font-medium" style={{ color: node.errors > 0 ? "#EF4444" : "#94A3B8" }}>
                        {node.errors}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent Incidents */}
        <Card className="xl:col-span-2 p-5">
          <SectionTitle>
            <AlertTriangle className="w-4 h-4" style={{ color: "#EF4444" }} />
            Recent Incidents
            <span className="ml-auto text-[10px] flex items-center gap-1 cursor-pointer" style={{ color: "#3B82F6" }}>
              View all <ArrowRight className="w-3 h-3" />
            </span>
          </SectionTitle>
          <div className="space-y-2">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                className="rounded-lg p-3 border cursor-pointer hover:opacity-80 transition-opacity"
                style={{ background: "#0F172A", borderColor: "#1E293B" }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold" style={{ color: "#94A3B8" }}>
                      {inc.id}
                    </span>
                    <SeverityBadge severity={inc.severity} />
                  </div>
                  <span
                    className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full`}
                    style={
                      inc.status === "active"
                        ? { background: "rgba(239,68,68,0.1)", color: "#EF4444" }
                        : { background: "rgba(34,197,94,0.1)", color: "#22C55E" }
                    }
                  >
                    {inc.status.toUpperCase()}
                  </span>
                </div>
                <div className="text-xs font-medium" style={{ color: "#F8FAFC" }}>
                  {inc.service}
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: "#94A3B8" }}>
                  {inc.desc}
                </div>
                <div className="text-[10px] mt-1.5" style={{ color: "#475569" }}>
                  {inc.time} today
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Real-time Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {/* CPU Usage */}
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>CPU Usage</SectionTitle>
            <span className="text-sm font-bold" style={{ color: "#3B82F6" }}>72%</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={cpuData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="gCpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} interval={4} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={2} fill="url(#gCpu)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Memory */}
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Memory Usage</SectionTitle>
            <span className="text-sm font-bold" style={{ color: "#A78BFA" }}>80%</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={memData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="gMem" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} interval={4} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="v" stroke="#A78BFA" strokeWidth={2} fill="url(#gMem)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Error Rate */}
        <Card className="xl:col-span-1 p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Error Rate</SectionTitle>
            <span className="text-sm font-bold" style={{ color: "#EF4444" }}>0.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={errData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} interval={4} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="v" stroke="#EF4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Request Latency */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Request Latency (ms)</SectionTitle>
            <span className="text-sm font-bold" style={{ color: "#EAB308" }}>57ms</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={latData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="gLat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EAB308" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#EAB308" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} interval={4} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="v" stroke="#EAB308" strokeWidth={2} fill="url(#gLat)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Throughput */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Throughput (req/s)</SectionTitle>
            <span className="text-sm font-bold" style={{ color: "#22C55E" }}>1,430</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={tputData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} interval={4} />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="v" fill="#22C55E" radius={[2, 2, 0, 0]} maxBarSize={12} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* AI Agent Activity Timeline */}
      <Card className="p-5">
        <SectionTitle>
          <Brain className="w-4 h-4" style={{ color: "#A78BFA" }} />
          AI Agent Activity — Live Pipeline
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#22C55E" }} />
            <span className="text-[10px]" style={{ color: "#22C55E" }}>Processing Incident #0471</span>
          </div>
        </SectionTitle>
        <div className="flex flex-col md:flex-row gap-0">
          {agentTimeline.map((item, idx) => {
            const statusCfg = {
              done: { color: "#22C55E", bg: "rgba(34,197,94,0.1)", label: "Done" },
              active: { color: "#3B82F6", bg: "rgba(59,130,246,0.1)", label: "Active" },
              pending: { color: "#EAB308", bg: "rgba(234,179,8,0.1)", label: "Pending" },
              idle: { color: "#475569", bg: "rgba(71,85,105,0.1)", label: "Idle" },
            };
            const sc = statusCfg[item.status as keyof typeof statusCfg];
            return (
              <div key={item.agent} className="flex-1 relative">
                <div className="flex md:flex-col items-start md:items-center gap-3 md:gap-2 p-4">
                  {/* Connector line */}
                  {idx < agentTimeline.length - 1 && (
                    <>
                      <div
                        className="hidden md:block absolute top-1/2 left-1/2 w-full h-px -translate-y-1/2 z-0"
                        style={{ background: item.status === "done" ? "#22C55E30" : "#1E293B" }}
                      />
                      <div
                        className="md:hidden absolute left-6 top-16 w-px h-4 z-0"
                        style={{ background: item.status === "done" ? "#22C55E30" : "#1E293B" }}
                      />
                    </>
                  )}
                  {/* Node */}
                  <div
                    className="relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{
                      borderColor: sc.color,
                      background: sc.bg,
                      color: sc.color,
                      boxShadow: item.status === "active" ? `0 0 12px ${sc.color}50` : "none",
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div className="md:text-center relative z-10">
                    <div className="text-xs font-bold" style={{ color: "#F8FAFC" }}>
                      {item.agent}
                    </div>
                    <div className="text-[10px] mt-0.5 max-w-[140px]" style={{ color: "#94A3B8" }}>
                      {item.action}
                    </div>
                    <div className="mt-1 flex md:justify-center items-center gap-1.5">
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: sc.bg, color: sc.color }}>
                        {sc.label}
                      </span>
                      <span className="text-[9px]" style={{ color: "#475569" }}>{item.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
