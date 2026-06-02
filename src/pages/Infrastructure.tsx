import { useState } from "react";
import {
  Server, Database, Layers, MessageSquare, Brain, X, Activity,
  Cpu, HardDrive, Wifi, AlertCircle,
} from "lucide-react";

const nodes = [
  {
    id: "backend",
    label: "Eluxar Backend",
    type: "Backend Services",
    icon: Server,
    status: "healthy",
    cpu: 72,
    ram: 68,
    latency: 45,
    errors: 2,
    uptime: "99.92%",
    instances: 4,
    region: "us-east-1",
    version: "v3.2.1",
    lastDeploy: "2h ago",
    x: 20, y: 30,
    connects: ["postgresql", "redis", "kafka"],
    logs: ["[15:28:12] Request processed 200 OK /api/users", "[15:28:10] DB query 42ms users.findMany", "[15:28:08] Cache hit rate 87%"],
  },
  {
    id: "frontend",
    label: "Eluxar Frontend",
    type: "Frontend",
    icon: Layers,
    status: "healthy",
    cpu: 31,
    ram: 42,
    latency: 28,
    errors: 0,
    uptime: "99.99%",
    instances: 3,
    region: "CDN Edge",
    version: "v2.8.0",
    lastDeploy: "5h ago",
    x: 20, y: 70,
    connects: ["backend"],
    logs: ["[15:28:11] Bundle served 1.2MB gzip", "[15:28:09] Edge cache hit", "[15:28:07] 1423 active sessions"],
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    type: "Database",
    icon: Database,
    status: "warning",
    cpu: 84,
    ram: 79,
    latency: 92,
    errors: 7,
    uptime: "99.81%",
    instances: 2,
    region: "us-east-1",
    version: "15.4",
    lastDeploy: "14d ago",
    x: 55, y: 20,
    connects: ["ai-service"],
    logs: ["[15:28:12] WARN: connection pool 87% utilized", "[15:28:10] Slow query 340ms SELECT users JOIN events", "[15:28:08] 7 errors in last 60s"],
  },
  {
    id: "redis",
    label: "Redis Cache",
    type: "Cache Layer",
    icon: Layers,
    status: "healthy",
    cpu: 18,
    ram: 35,
    latency: 1,
    errors: 0,
    uptime: "100%",
    instances: 3,
    region: "us-east-1",
    version: "7.2",
    lastDeploy: "7d ago",
    x: 55, y: 55,
    connects: [],
    logs: ["[15:28:12] HIT key:session:abc123", "[15:28:11] 23,400 ops/sec", "[15:28:09] Memory: 1.2GB / 8GB"],
  },
  {
    id: "kafka",
    label: "Apache Kafka",
    type: "Message Broker",
    icon: MessageSquare,
    status: "critical",
    cpu: 95,
    ram: 91,
    latency: 380,
    errors: 43,
    uptime: "98.4%",
    instances: 5,
    region: "us-east-1",
    version: "3.6.0",
    lastDeploy: "3d ago",
    x: 55, y: 80,
    connects: ["ai-service"],
    logs: ["[15:28:12] CRIT: consumer lag 48,230 msgs on topic orders", "[15:28:10] Broker 3 partition rebalancing", "[15:28:08] 43 message delivery failures"],
  },
  {
    id: "ai-service",
    label: "AI Service",
    type: "AI Services",
    icon: Brain,
    status: "healthy",
    cpu: 61,
    ram: 74,
    latency: 120,
    errors: 1,
    uptime: "99.95%",
    instances: 2,
    region: "us-west-2",
    version: "v1.4.2",
    lastDeploy: "1d ago",
    x: 80, y: 50,
    connects: [],
    logs: ["[15:28:12] Model inference 118ms latency", "[15:28:10] Diagnosis confidence 97.3%", "[15:28:08] 1 timeout in last 5min"],
  },
];

const statusColors: Record<string, { border: string; bg: string; text: string; pulse?: boolean }> = {
  healthy: { border: "#22C55E", bg: "rgba(34,197,94,0.08)", text: "#22C55E" },
  warning: { border: "#EAB308", bg: "rgba(234,179,8,0.08)", text: "#EAB308" },
  critical: { border: "#EF4444", bg: "rgba(239,68,68,0.12)", text: "#EF4444", pulse: true },
};

function MetricBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 rounded-full w-full" style={{ background: "#1E293B" }}>
      <div className="h-1.5 rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

export function Infrastructure() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedNode = nodes.find((n) => n.id === selected);

  const typeGroups = [
    { label: "Frontend", ids: ["frontend"] },
    { label: "Backend Services", ids: ["backend"] },
    { label: "Databases", ids: ["postgresql"] },
    { label: "Cache Layer", ids: ["redis"] },
    { label: "Message Broker", ids: ["kafka"] },
    { label: "AI Services", ids: ["ai-service"] },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Infrastructure</h1>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            {nodes.length} nodes monitored across 2 regions
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[
            { label: "Healthy", color: "#22C55E", count: nodes.filter((n) => n.status === "healthy").length },
            { label: "Warning", color: "#EAB308", count: nodes.filter((n) => n.status === "warning").length },
            { label: "Critical", color: "#EF4444", count: nodes.filter((n) => n.status === "critical").length },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border" style={{ borderColor: `${s.color}30`, background: `${s.color}08` }}>
              <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
              <span style={{ color: s.color }}>{s.count} {s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        {/* Topology Grid */}
        <div className="flex-1">
          <div
            className="rounded-xl border p-6"
            style={{ background: "#1E293B", borderColor: "#334155" }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {typeGroups.map((group) => (
                <div key={group.label}>
                  <div className="text-[10px] uppercase tracking-widest mb-2 font-semibold" style={{ color: "#475569" }}>
                    {group.label}
                  </div>
                  {group.ids.map((nodeId) => {
                    const node = nodes.find((n) => n.id === nodeId)!;
                    const sc = statusColors[node.status];
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelected(selected === node.id ? null : node.id)}
                        className="rounded-xl p-4 border cursor-pointer transition-all hover:scale-[1.02]"
                        style={{
                          background: selected === node.id ? sc.bg : "#0F172A",
                          borderColor: selected === node.id ? sc.border : "#334155",
                          boxShadow: selected === node.id ? `0 0 16px ${sc.border}30` : "none",
                        }}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: `${sc.border}20` }}
                          >
                            <Icon className="w-4 h-4" style={{ color: sc.border }} />
                          </div>
                          <div>
                            <div className="text-xs font-semibold" style={{ color: "#F8FAFC" }}>{node.label}</div>
                            <div className="text-[9px]" style={{ color: sc.text }}>● {node.status}</div>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span style={{ color: "#475569" }}>CPU</span>
                            <span style={{ color: node.cpu > 80 ? "#EF4444" : "#94A3B8" }}>{node.cpu}%</span>
                          </div>
                          <MetricBar value={node.cpu} color={node.cpu > 80 ? "#EF4444" : node.cpu > 60 ? "#EAB308" : "#22C55E"} />
                          <div className="flex items-center justify-between text-[10px]">
                            <span style={{ color: "#475569" }}>RAM</span>
                            <span style={{ color: node.ram > 80 ? "#EF4444" : "#94A3B8" }}>{node.ram}%</span>
                          </div>
                          <MetricBar value={node.ram} color={node.ram > 80 ? "#EF4444" : node.ram > 60 ? "#EAB308" : "#22C55E"} />
                          <div className="grid grid-cols-2 gap-x-2 pt-1 text-[10px]">
                            <div style={{ color: "#475569" }}>
                              Lat: <span style={{ color: node.latency > 100 ? "#EAB308" : "#94A3B8" }}>{node.latency}ms</span>
                            </div>
                            <div style={{ color: "#475569" }}>
                              Err: <span style={{ color: node.errors > 0 ? "#EF4444" : "#94A3B8" }}>{node.errors}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        {selectedNode && (() => {
          const sc = statusColors[selectedNode.status];
          const Icon = selectedNode.icon;
          return (
            <div
              className="w-80 flex-shrink-0 rounded-xl border overflow-hidden"
              style={{ background: "#1E293B", borderColor: "#334155" }}
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "#334155" }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${sc.border}20` }}>
                    <Icon className="w-4 h-4" style={{ color: sc.border }} />
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: "#F8FAFC" }}>{selectedNode.label}</div>
                    <div className="text-[10px]" style={{ color: sc.text }}>● {selectedNode.status}</div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-[#475569] hover:text-[#94A3B8]">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { label: "Type", value: selectedNode.type },
                    { label: "Instances", value: String(selectedNode.instances) },
                    { label: "Region", value: selectedNode.region },
                    { label: "Version", value: selectedNode.version },
                    { label: "Uptime", value: selectedNode.uptime },
                    { label: "Last Deploy", value: selectedNode.lastDeploy },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg p-2" style={{ background: "#0F172A" }}>
                      <div style={{ color: "#475569" }}>{item.label}</div>
                      <div className="font-medium" style={{ color: "#F8FAFC" }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Metrics */}
                <div>
                  <div className="text-[10px] uppercase tracking-widest mb-2 font-semibold" style={{ color: "#475569" }}>
                    Metrics
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "CPU Usage", value: selectedNode.cpu, unit: "%" },
                      { label: "Memory", value: selectedNode.ram, unit: "%" },
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span style={{ color: "#94A3B8" }}>{m.label}</span>
                          <span style={{ color: m.value > 80 ? "#EF4444" : "#F8FAFC" }}>{m.value}{m.unit}</span>
                        </div>
                        <MetricBar value={m.value} color={m.value > 80 ? "#EF4444" : m.value > 60 ? "#EAB308" : "#22C55E"} />
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg p-2" style={{ background: "#0F172A" }}>
                        <div style={{ color: "#475569" }}>Latency</div>
                        <div className="font-bold" style={{ color: selectedNode.latency > 100 ? "#EAB308" : "#22C55E" }}>
                          {selectedNode.latency}ms
                        </div>
                      </div>
                      <div className="rounded-lg p-2" style={{ background: "#0F172A" }}>
                        <div style={{ color: "#475569" }}>Errors/h</div>
                        <div className="font-bold" style={{ color: selectedNode.errors > 0 ? "#EF4444" : "#22C55E" }}>
                          {selectedNode.errors}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Logs */}
                <div>
                  <div className="text-[10px] uppercase tracking-widest mb-2 font-semibold" style={{ color: "#475569" }}>
                    Recent Logs
                  </div>
                  <div className="rounded-lg p-3 space-y-1.5 font-mono text-[10px]" style={{ background: "#0F172A" }}>
                    {selectedNode.logs.map((log, i) => (
                      <div key={i} style={{ color: log.includes("CRIT") ? "#EF4444" : log.includes("WARN") ? "#EAB308" : "#94A3B8" }}>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connections */}
                {selectedNode.connects.length > 0 && (
                  <div>
                    <div className="text-[10px] uppercase tracking-widest mb-2 font-semibold" style={{ color: "#475569" }}>
                      Connects To
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedNode.connects.map((c) => {
                        const cn = nodes.find((n) => n.id === c);
                        return (
                          <button
                            key={c}
                            onClick={() => setSelected(c)}
                            className="text-[10px] px-2 py-1 rounded-lg border transition-colors hover:opacity-80"
                            style={{ borderColor: "#334155", color: "#94A3B8", background: "#0F172A" }}
                          >
                            {cn?.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
