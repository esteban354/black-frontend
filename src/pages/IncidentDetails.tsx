import { useState } from "react";
import {
  AlertTriangle, Brain, ChevronDown, ChevronUp, Clock,
  CheckCircle, XCircle, Activity, BarChart3, FileText,
} from "lucide-react";

const incidents = [
  {
    id: "#0471",
    title: "Kafka Broker Partition Lag Critical",
    service: "Apache Kafka",
    severity: "critical",
    status: "active",
    startTime: "15:28:04",
    duration: "12m 34s",
    confidence: 94,
    rootCause: "Consumer group 'orders-processor' fell behind due to a Java GC pause on broker-3, causing a cascade partition rebalance that increased lag to 48,230 messages.",
    timeline: [
      { time: "15:28:04", title: "Anomaly Detected", desc: "Consumer lag exceeded threshold (48,230 msgs). Alert triggered by Detector agent.", type: "detect" },
      { time: "15:28:08", title: "Diagnosis Started", desc: "Diagnosticador agent initiated analysis across 5 broker nodes and 3 consumer groups.", type: "diagnose" },
      { time: "15:28:15", title: "Root Cause Identified", desc: "GC pause on broker-3 (2.4s stop-the-world) identified as trigger. Cascade rebalance confirmed.", type: "identify" },
      { time: "15:28:22", title: "Remediation Plan Generated", desc: "Planificador agent proposed 3 options: consumer restart, partition reassignment, or replica scale-out.", type: "plan" },
      { time: "15:28:28", title: "Awaiting Human Approval", desc: "Scale consumer group to 8 replicas. Estimated resolution: 4-6 minutes. Risk: Low.", type: "approve" },
      { time: "—", title: "Execution Pending", desc: "Waiting for approval to trigger autoscaling sequence.", type: "pending" },
    ],
    hypotheses: [
      { text: "GC pause on broker-3 caused stop-the-world", confidence: 94, accepted: true },
      { text: "Network partition between broker-3 and ZooKeeper", confidence: 12, accepted: false },
      { text: "Consumer application memory leak", confidence: 31, accepted: false },
    ],
    evidence: [
      "JVM GC logs: 2.4s pause detected at 15:28:02",
      "Broker-3 partition offline alerts: 7 partitions",
      "Consumer lag delta: +12,000 msgs/min",
      "CPU spike to 95% correlates with GC event",
    ],
    logs: [
      "[15:28:12] WARN  broker-3: UncleanLeaderElection detected",
      "[15:28:10] ERROR broker-3: GC pause 2381ms exceeded threshold",
      "[15:28:08] INFO  Rebalancing consumer group orders-processor",
      "[15:28:06] WARN  Lag threshold exceeded: 48230 messages",
      "[15:28:04] INFO  Alert fired: kafka.consumer.lag.critical",
    ],
  },
  {
    id: "#0470",
    title: "PostgreSQL Connection Pool Exhausted",
    service: "PostgreSQL",
    severity: "warning",
    status: "active",
    startTime: "15:19:41",
    duration: "21m 17s",
    confidence: 88,
    rootCause: "Increase in concurrent API calls from Eluxar Backend caused connection pool utilization to spike to 87%, slowing query execution across user-facing endpoints.",
    timeline: [
      { time: "15:19:41", title: "Anomaly Detected", desc: "Connection pool utilization crossed 80% threshold.", type: "detect" },
      { time: "15:19:45", title: "Diagnosis Started", desc: "Analyzing query patterns and active connections.", type: "diagnose" },
      { time: "15:19:52", title: "Root Cause Identified", desc: "Slow N+1 query pattern in /api/events endpoint increasing hold time.", type: "identify" },
      { time: "15:20:01", title: "Plan Generated", desc: "Options: query optimization, pool size increase, or connection timeout reduction.", type: "plan" },
      { time: "15:20:10", title: "Awaiting Approval", desc: "Increase connection pool from 50 to 100. Risk: Medium.", type: "approve" },
    ],
    hypotheses: [
      { text: "N+1 query pattern holding connections longer", confidence: 88, accepted: true },
      { text: "Traffic spike from external campaign", confidence: 45, accepted: false },
      { text: "Connection leak in backend service", confidence: 22, accepted: false },
    ],
    evidence: [
      "Pool utilization: 87% (43/50 connections)",
      "Avg connection hold time: 380ms (normal: 45ms)",
      "Slow query log: 7 queries > 300ms",
      "API traffic +23% vs 24h baseline",
    ],
    logs: [
      "[15:39:58] WARN  pg_pool: connections 43/50 (86%)",
      "[15:39:51] SLOW  340ms SELECT * FROM events JOIN users WHERE...",
      "[15:39:44] WARN  Query queue depth: 12 waiting",
      "[15:39:41] INFO  Alert fired: pg.connection_pool.high",
    ],
  },
];

const typeColors: Record<string, { color: string; bg: string; icon: any }> = {
  detect:   { color: "#3B82F6", bg: "rgba(59,130,246,0.1)", icon: Activity },
  diagnose: { color: "#A78BFA", bg: "rgba(167,139,250,0.1)", icon: Brain },
  identify: { color: "#F59E0B", bg: "rgba(245,158,11,0.1)", icon: AlertTriangle },
  plan:     { color: "#06B6D4", bg: "rgba(6,182,212,0.1)", icon: BarChart3 },
  approve:  { color: "#EAB308", bg: "rgba(234,179,8,0.1)", icon: Clock },
  pending:  { color: "#475569", bg: "rgba(71,85,105,0.1)", icon: Clock },
};

export function IncidentDetails() {
  const [selectedId, setSelectedId] = useState<string>("#0471");
  const incident = incidents.find((i) => i.id === selectedId) ?? incidents[0];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Incident Details</h1>
        <div className="flex gap-2">
          {incidents.map((inc) => (
            <button
              key={inc.id}
              onClick={() => setSelectedId(inc.id)}
              className="text-xs px-3 py-1.5 rounded-lg border transition-all"
              style={
                selectedId === inc.id
                  ? { borderColor: "#3B82F6", background: "rgba(59,130,246,0.1)", color: "#3B82F6" }
                  : { borderColor: "#334155", color: "#94A3B8" }
              }
            >
              {inc.id}
              <span
                className="ml-1.5 text-[9px] font-bold px-1 py-0.5 rounded"
                style={
                  inc.severity === "critical"
                    ? { background: "rgba(239,68,68,0.15)", color: "#EF4444" }
                    : { background: "rgba(234,179,8,0.15)", color: "#EAB308" }
                }
              >
                {inc.severity.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Incident Banner */}
      <div
        className="rounded-xl border p-4"
        style={{
          background: incident.severity === "critical" ? "rgba(239,68,68,0.05)" : "rgba(234,179,8,0.05)",
          borderColor: incident.severity === "critical" ? "rgba(239,68,68,0.3)" : "rgba(234,179,8,0.3)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: incident.severity === "critical" ? "rgba(239,68,68,0.15)" : "rgba(234,179,8,0.15)" }}
            >
              <AlertTriangle className="w-5 h-5" style={{ color: incident.severity === "critical" ? "#EF4444" : "#EAB308" }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold" style={{ color: "#94A3B8" }}>{incident.id}</span>
                <span
                  className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                  style={
                    incident.status === "active"
                      ? { background: "rgba(239,68,68,0.15)", color: "#EF4444" }
                      : { background: "rgba(34,197,94,0.15)", color: "#22C55E" }
                  }
                >
                  {incident.status}
                </span>
              </div>
              <div className="font-semibold text-sm" style={{ color: "#F8FAFC" }}>{incident.title}</div>
            </div>
          </div>
          <div className="text-right text-xs">
            <div style={{ color: "#94A3B8" }}>
              <span style={{ color: "#475569" }}>Service: </span>{incident.service}
            </div>
            <div style={{ color: "#94A3B8" }}>
              <span style={{ color: "#475569" }}>Started: </span>{incident.startTime}
            </div>
            <div style={{ color: "#EAB308" }}>
              <span style={{ color: "#475569" }}>Duration: </span>{incident.duration}
            </div>
          </div>
        </div>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Left: Timeline */}
        <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
          <h3 className="text-sm font-semibold mb-5 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
            <Clock className="w-4 h-4" style={{ color: "#3B82F6" }} />
            Incident Timeline
          </h3>
          <div className="space-y-0">
            {incident.timeline.map((step, idx) => {
              const tc = typeColors[step.type];
              const TIcon = tc.icon;
              const isLast = idx === incident.timeline.length - 1;
              return (
                <div key={idx} className="flex gap-4">
                  {/* Icon + line */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                      style={{ background: tc.bg, border: `1.5px solid ${tc.color}` }}
                    >
                      <TIcon className="w-3.5 h-3.5" style={{ color: tc.color }} />
                    </div>
                    {!isLast && (
                      <div className="flex-1 w-px my-1" style={{ background: "#334155", minHeight: 24 }} />
                    )}
                  </div>
                  {/* Content */}
                  <div className={`pb-5 ${isLast ? "opacity-50" : ""}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold" style={{ color: "#F8FAFC" }}>{step.title}</span>
                      <span className="text-[10px] font-mono" style={{ color: "#475569" }}>{step.time}</span>
                    </div>
                    <p className="text-xs" style={{ color: "#94A3B8" }}>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Logs */}
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-widest font-semibold mb-2" style={{ color: "#475569" }}>
              Relevant Logs
            </div>
            <div className="rounded-lg p-3 font-mono text-[10px] space-y-1" style={{ background: "#0F172A" }}>
              {incident.logs.map((log, i) => (
                <div key={i} style={{ color: log.includes("ERROR") || log.includes("CRIT") ? "#EF4444" : log.includes("WARN") ? "#EAB308" : "#475569" }}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: AI Analysis */}
        <div className="space-y-4">
          {/* Confidence */}
          <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
              <Brain className="w-4 h-4" style={{ color: "#A78BFA" }} />
              AI Analysis
            </h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1E293B" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke="#A78BFA" strokeWidth="3"
                    strokeDasharray={`${incident.confidence} ${100 - incident.confidence}`}
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 6px #A78BFA60)" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold" style={{ color: "#A78BFA" }}>{incident.confidence}%</span>
                  <span className="text-[8px]" style={{ color: "#475569" }}>Confidence</span>
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold mb-1" style={{ color: "#F8FAFC" }}>Root Cause Analysis</div>
                <p className="text-xs leading-relaxed" style={{ color: "#94A3B8" }}>{incident.rootCause}</p>
              </div>
            </div>
          </div>

          {/* Hypotheses */}
          <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
            <div className="text-xs font-semibold mb-3" style={{ color: "#F8FAFC" }}>Detected Hypotheses</div>
            <div className="space-y-2">
              {incident.hypotheses.map((h, i) => (
                <div key={i} className="rounded-lg p-3 flex items-start gap-3" style={{ background: "#0F172A" }}>
                  {h.accepted
                    ? <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#22C55E" }} />
                    : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#475569" }} />
                  }
                  <div className="flex-1">
                    <div className="text-xs" style={{ color: h.accepted ? "#F8FAFC" : "#94A3B8" }}>{h.text}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 rounded-full" style={{ background: "#1E293B" }}>
                        <div
                          className="h-1 rounded-full"
                          style={{ width: `${h.confidence}%`, background: h.accepted ? "#22C55E" : "#475569" }}
                        />
                      </div>
                      <span className="text-[10px]" style={{ color: h.accepted ? "#22C55E" : "#475569" }}>
                        {h.confidence}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence */}
          <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
            <div className="text-xs font-semibold mb-3" style={{ color: "#F8FAFC" }}>Evidence Collected</div>
            <div className="space-y-2">
              {incident.evidence.map((e, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#3B82F6" }} />
                  <span className="text-xs" style={{ color: "#94A3B8" }}>{e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
