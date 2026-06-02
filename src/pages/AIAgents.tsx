import { Brain, Search, Map, Zap, FileText, CheckCircle, Clock, Activity, TrendingUp } from "lucide-react";

const agents = [
  {
    id: "detector",
    name: "Detector",
    role: "Anomaly Detection",
    icon: Search,
    color: "#3B82F6",
    status: "active",
    execTime: "0.8s",
    lastActivity: "15:28:04",
    successRate: 99.1,
    incidentsProcessed: 1284,
    description: "Monitors all telemetry streams in real-time. Uses ML-based anomaly detection across metrics, logs, and traces to identify deviations from baseline behavior.",
    capabilities: ["Time-series anomaly detection", "Log pattern matching", "Trace correlation", "Multi-source correlation"],
    currentTask: "Monitoring 247 services — Kafka consumer lag spike detected",
  },
  {
    id: "diagnosticador",
    name: "Diagnosticador",
    role: "Root Cause Analysis",
    icon: Brain,
    color: "#A78BFA",
    status: "active",
    execTime: "3.2s",
    lastActivity: "15:28:08",
    successRate: 97.3,
    incidentsProcessed: 1201,
    description: "Performs deep causal analysis using dependency graphs, historical patterns, and distributed trace analysis to identify root causes with confidence scoring.",
    capabilities: ["Causal graph traversal", "Historical pattern matching", "Dependency mapping", "Confidence scoring"],
    currentTask: "Analyzing Kafka broker partition lag — 94% confidence",
  },
  {
    id: "planificador",
    name: "Planificador",
    role: "Remediation Planning",
    icon: Map,
    color: "#06B6D4",
    status: "processing",
    execTime: "2.1s",
    lastActivity: "15:28:15",
    successRate: 95.8,
    incidentsProcessed: 1189,
    description: "Generates ranked remediation plans considering risk, blast radius, rollback capability, and historical success rates. Proposes both automated and manual options.",
    capabilities: ["Risk assessment", "Plan ranking & scoring", "Rollback planning", "Resource optimization"],
    currentTask: "Generating consumer scale-out plan — estimating blast radius",
  },
  {
    id: "ejecutor",
    name: "Ejecutor",
    role: "Action Execution",
    icon: Zap,
    color: "#F59E0B",
    status: "waiting",
    execTime: "4.7s",
    lastActivity: "15:24:12",
    successRate: 98.2,
    incidentsProcessed: 987,
    description: "Executes approved remediation actions with full audit trails. Supports dry-run mode, progressive rollouts, and automatic rollback on failure detection.",
    capabilities: ["Kubernetes operations", "Database tuning", "Auto-scaling triggers", "Config management"],
    currentTask: "Awaiting human approval for incident #0471",
  },
  {
    id: "redactor",
    name: "Redactor",
    role: "Postmortem Generation",
    icon: FileText,
    color: "#22C55E",
    status: "idle",
    execTime: "8.4s",
    lastActivity: "14:52:33",
    successRate: 99.7,
    incidentsProcessed: 842,
    description: "Automatically generates comprehensive postmortem reports, incident summaries, and actionable learning documents using LLM synthesis of all incident artifacts.",
    capabilities: ["Executive summaries", "Technical analysis", "Action item generation", "Lessons learned"],
    currentTask: "Idle — completed 3 reports today",
  },
];

const globalMetrics = [
  { label: "Total Incidents Analyzed", value: "1,284", icon: Activity, color: "#3B82F6" },
  { label: "Diagnosis Accuracy", value: "97.3%", icon: Brain, color: "#A78BFA" },
  { label: "Successful Actions", value: "987", icon: CheckCircle, color: "#22C55E" },
  { label: "Avg Resolution Time", value: "4m 12s", icon: Clock, color: "#EAB308" },
];

const statusCfg: Record<string, { label: string; color: string; bg: string; pulse?: boolean }> = {
  active:     { label: "Active", color: "#22C55E", bg: "rgba(34,197,94,0.12)", pulse: true },
  processing: { label: "Processing", color: "#3B82F6", bg: "rgba(59,130,246,0.12)", pulse: true },
  waiting:    { label: "Awaiting Approval", color: "#EAB308", bg: "rgba(234,179,8,0.12)" },
  idle:       { label: "Idle", color: "#475569", bg: "rgba(71,85,105,0.12)" },
};

export function AIAgents() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>AI Agents Center</h1>
        <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
          Autonomous intelligence pipeline — 5 specialized agents
        </p>
      </div>

      {/* Global Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {globalMetrics.map((m) => (
          <div key={m.label} className="rounded-xl border p-4" style={{ background: "#1E293B", borderColor: "#334155" }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: `${m.color}20` }}>
              <m.icon className="w-4 h-4" style={{ color: m.color }} />
            </div>
            <div className="text-2xl font-bold" style={{ color: "#F8FAFC" }}>{m.value}</div>
            <div className="text-[11px] mt-0.5" style={{ color: "#94A3B8" }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Pipeline Label */}
      <div className="flex items-center gap-3">
        <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#475569" }}>
          Autonomous Agent Pipeline
        </div>
        <div className="flex-1 h-px" style={{ background: "#1E293B" }} />
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#22C55E" }} />
          <span className="text-[10px]" style={{ color: "#22C55E" }}>3 agents running</span>
        </div>
      </div>

      {/* Vertical Pipeline */}
      <div className="relative">
        {/* Vertical connector line */}
        <div
          className="absolute left-8 top-8 bottom-8 w-px hidden lg:block"
          style={{ background: "linear-gradient(180deg, #3B82F6 0%, #A78BFA 25%, #06B6D4 50%, #F59E0B 75%, #22C55E 100%)" }}
        />

        <div className="space-y-3">
          {agents.map((agent, idx) => {
            const sc = statusCfg[agent.status];
            const Icon = agent.icon;
            return (
              <div key={agent.id} className="relative flex gap-4">
                {/* Step indicator */}
                <div className="flex-shrink-0 flex flex-col items-center z-10">
                  <div
                    className="w-16 h-16 rounded-2xl border-2 flex items-center justify-center relative"
                    style={{
                      background: `${agent.color}15`,
                      borderColor: agent.color,
                      boxShadow: sc.pulse ? `0 0 20px ${agent.color}40` : "none",
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: agent.color }} />
                    {sc.pulse && (
                      <div
                        className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse"
                        style={{ background: sc.color }}
                      />
                    )}
                  </div>
                </div>

                {/* Agent Card */}
                <div
                  className="flex-1 rounded-xl border p-5 transition-all"
                  style={{ background: "#1E293B", borderColor: "#334155" }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <h3 className="font-bold" style={{ color: "#F8FAFC" }}>{agent.name}</h3>
                        <span
                          className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full"
                          style={{ background: sc.bg, color: sc.color }}
                        >
                          {sc.label}
                        </span>
                      </div>
                      <div className="text-xs" style={{ color: "#94A3B8" }}>{agent.role}</div>
                    </div>
                    <div className="text-right text-xs">
                      <div style={{ color: "#475569" }}>
                        Exec time: <span style={{ color: "#F8FAFC" }}>{agent.execTime}</span>
                      </div>
                      <div style={{ color: "#475569" }}>
                        Last: <span style={{ color: "#94A3B8" }}>{agent.lastActivity}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs mb-4 leading-relaxed" style={{ color: "#94A3B8" }}>
                    {agent.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Current Task */}
                    <div className="md:col-span-2 rounded-lg p-3" style={{ background: "#0F172A" }}>
                      <div className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: "#475569" }}>
                        Current Task
                      </div>
                      <div className="text-xs" style={{ color: agent.status === "idle" ? "#475569" : "#F8FAFC" }}>
                        {agent.currentTask}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg p-2.5 text-center" style={{ background: "#0F172A" }}>
                        <div className="text-sm font-bold" style={{ color: agent.color }}>
                          {agent.successRate}%
                        </div>
                        <div className="text-[9px]" style={{ color: "#475569" }}>Success</div>
                      </div>
                      <div className="rounded-lg p-2.5 text-center" style={{ background: "#0F172A" }}>
                        <div className="text-sm font-bold" style={{ color: "#F8FAFC" }}>
                          {agent.incidentsProcessed.toLocaleString()}
                        </div>
                        <div className="text-[9px]" style={{ color: "#475569" }}>Processed</div>
                      </div>
                    </div>
                  </div>

                  {/* Capabilities */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {agent.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="text-[9px] px-2 py-0.5 rounded-full border"
                        style={{ borderColor: `${agent.color}30`, color: agent.color, background: `${agent.color}08` }}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
