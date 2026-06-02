import { useState } from "react";
import { CheckCircle, XCircle, AlertTriangle, Clock, Zap, ShieldCheck, Brain, ChevronDown, ChevronUp } from "lucide-react";

const initialApprovals = [
  {
    id: "#0471",
    service: "Apache Kafka",
    severity: "critical",
    problem: "Consumer group 'orders-processor' lag reached 48,230 messages — critical threshold exceeded. Broker-3 experienced a 2.4s GC pause causing cascade partition rebalance.",
    diagnosis: "Java GC stop-the-world pause on broker-3 triggered partition leader elections, causing downstream consumer slowdown.",
    action: "Scale consumer group 'orders-processor' from 4 to 8 replicas and restart broker-3 with optimized GC settings (G1GC with -Xmx8g).",
    risk: "Low",
    riskColor: "#22C55E",
    successProb: 92,
    estimatedTime: "4-6 minutes",
    impact: "Orders processing restored. No data loss expected. Temporary 30s consumer pause during restart.",
    agent: "Planificador v2.4",
    time: "15:28:28",
    status: "pending",
  },
  {
    id: "#0470",
    service: "PostgreSQL",
    severity: "warning",
    problem: "Connection pool utilization at 87% (43/50 connections). Average query hold time increased to 380ms vs baseline 45ms.",
    diagnosis: "N+1 query pattern in /api/events endpoint causing extended connection hold times under load.",
    action: "Temporarily increase connection pool size from 50 to 100 connections and enable PgBouncer connection pooling in transaction mode.",
    risk: "Medium",
    riskColor: "#EAB308",
    successProb: 84,
    estimatedTime: "1-2 minutes",
    impact: "Immediate reduction in connection queue depth. Memory usage will increase by ~2GB on db-primary.",
    agent: "Planificador v2.4",
    time: "15:20:10",
    status: "pending",
  },
  {
    id: "#0468",
    service: "Eluxar Backend",
    severity: "info",
    problem: "Memory usage trending upward (78% → 92% in 2h). GC pressure increasing, potential OOM risk in next 45 minutes.",
    diagnosis: "Memory leak in WebSocket connection handler — sessions not being properly garbage collected on disconnect.",
    action: "Perform rolling restart of backend pods with 20% canary deployment. Apply hotfix patch v3.2.2 which resolves the WebSocket handler memory leak.",
    risk: "Low",
    riskColor: "#22C55E",
    successProb: 97,
    estimatedTime: "8-12 minutes",
    impact: "~200ms latency increase during rolling restart. No downtime expected with 4-replica deployment.",
    agent: "Planificador v2.4",
    time: "14:55:30",
    status: "pending",
  },
  {
    id: "#0466",
    service: "Redis Cache",
    severity: "info",
    problem: "Cache hit rate dropped from 87% to 61% — increased database load detected.",
    diagnosis: "Cache eviction policy causing premature eviction of frequently accessed session keys under memory pressure.",
    action: "Update Redis maxmemory-policy from 'allkeys-lru' to 'volatile-lfu' and increase maxmemory from 4GB to 6GB.",
    risk: "Low",
    riskColor: "#22C55E",
    successProb: 89,
    estimatedTime: "< 1 minute",
    impact: "Cache hit rate expected to recover to 85%+ within 15 minutes. No service disruption.",
    agent: "Planificador v2.4",
    time: "14:31:15",
    status: "pending",
  },
  {
    id: "#0465",
    service: "AI Service",
    severity: "info",
    problem: "Model inference timeout rate at 2.3% in last hour. P99 latency increased to 8.4s (SLA: 5s).",
    diagnosis: "GPU memory fragmentation causing slow inference on model v3.1 for long context inputs (>2048 tokens).",
    action: "Restart AI Service pods to clear GPU memory fragmentation and enable dynamic batching for long-context requests.",
    risk: "Low",
    riskColor: "#22C55E",
    successProb: 91,
    estimatedTime: "2-3 minutes",
    impact: "Brief 90s inference unavailability during pod restart. Requests will queue and process after restart.",
    agent: "Planificador v2.4",
    time: "14:18:44",
    status: "pending",
  },
];

const severityColors: Record<string, { color: string; bg: string }> = {
  critical: { color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
  warning:  { color: "#EAB308", bg: "rgba(234,179,8,0.1)" },
  info:     { color: "#3B82F6", bg: "rgba(59,130,246,0.1)" },
};

export function ApprovalCenter() {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleApprove = (id: string) => {
    setApprovals((prev) => prev.map((a) => a.id === id ? { ...a, status: "approved" } : a));
  };
  const handleReject = (id: string) => {
    setApprovals((prev) => prev.map((a) => a.id === id ? { ...a, status: "rejected" } : a));
  };

  const pending = approvals.filter((a) => a.status === "pending");
  const resolved = approvals.filter((a) => a.status !== "pending");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Approval Center</h1>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            Human-in-the-loop control — {pending.length} action{pending.length !== 1 ? "s" : ""} pending review
          </p>
        </div>
        <div
          className="rounded-lg px-4 py-2 text-sm font-semibold"
          style={{ background: "rgba(234,179,8,0.1)", color: "#EAB308", border: "1px solid rgba(234,179,8,0.3)" }}
        >
          {pending.length} Pending
        </div>
      </div>

      {/* Pending Approvals */}
      {pending.length > 0 && (
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#475569" }}>
            Awaiting Decision
          </div>
          {pending.map((item) => {
            const sc = severityColors[item.severity];
            const isExpanded = expanded === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border overflow-hidden transition-all"
                style={{ background: "#1E293B", borderColor: "#334155" }}
              >
                {/* Card Header */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: sc.bg }}
                      >
                        <AlertTriangle className="w-5 h-5" style={{ color: sc.color }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold" style={{ color: "#94A3B8" }}>{item.id}</span>
                          <span
                            className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full"
                            style={{ background: sc.bg, color: sc.color }}
                          >
                            {item.severity}
                          </span>
                        </div>
                        <div className="font-semibold text-sm" style={{ color: "#F8FAFC" }}>{item.service}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" style={{ color: "#475569" }} />
                      <span className="text-xs" style={{ color: "#475569" }}>{item.time}</span>
                      <button
                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                        className="text-[#475569] hover:text-[#94A3B8] ml-2"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Problem + Action */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="rounded-lg p-3" style={{ background: "#0F172A" }}>
                      <div className="text-[10px] uppercase tracking-wider font-semibold mb-1.5" style={{ color: "#475569" }}>Problem</div>
                      <p className="text-xs leading-relaxed" style={{ color: "#94A3B8" }}>{item.problem}</p>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "#0F172A" }}>
                      <div className="text-[10px] uppercase tracking-wider font-semibold mb-1.5" style={{ color: "#3B82F6" }}>Proposed Action</div>
                      <p className="text-xs leading-relaxed" style={{ color: "#F8FAFC" }}>{item.action}</p>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" style={{ color: item.riskColor }} />
                      <span className="text-xs" style={{ color: item.riskColor }}>Risk: {item.risk}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" style={{ color: "#A78BFA" }} />
                      <span className="text-xs" style={{ color: "#A78BFA" }}>Success probability: {item.successProb}%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" style={{ color: "#94A3B8" }} />
                      <span className="text-xs" style={{ color: "#94A3B8" }}>Est. resolution: {item.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" style={{ color: "#94A3B8" }} />
                      <span className="text-xs" style={{ color: "#475569" }}>{item.agent}</span>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div className="mb-4 space-y-2">
                      <div className="rounded-lg p-3" style={{ background: "#0F172A" }}>
                        <div className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: "#475569" }}>Diagnosis</div>
                        <p className="text-xs" style={{ color: "#94A3B8" }}>{item.diagnosis}</p>
                      </div>
                      <div className="rounded-lg p-3" style={{ background: "#0F172A" }}>
                        <div className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: "#475569" }}>Expected Impact</div>
                        <p className="text-xs" style={{ color: "#94A3B8" }}>{item.impact}</p>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleApprove(item.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                      style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E", border: "1px solid rgba(34,197,94,0.3)" }}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(item.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                      style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.3)" }}
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Resolved */}
      {resolved.length > 0 && (
        <div className="space-y-2">
          <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#475569" }}>
            Resolved
          </div>
          {resolved.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border p-4 flex items-center justify-between"
              style={{ background: "#1E293B", borderColor: "#334155", opacity: 0.7 }}
            >
              <div className="flex items-center gap-3">
                {item.status === "approved"
                  ? <CheckCircle className="w-5 h-5" style={{ color: "#22C55E" }} />
                  : <XCircle className="w-5 h-5" style={{ color: "#EF4444" }} />
                }
                <div>
                  <span className="font-mono text-xs font-bold" style={{ color: "#94A3B8" }}>{item.id}</span>
                  <span className="ml-2 text-xs" style={{ color: "#F8FAFC" }}>{item.service}</span>
                </div>
              </div>
              <span
                className="text-[10px] font-bold uppercase px-2 py-1 rounded-full"
                style={
                  item.status === "approved"
                    ? { background: "rgba(34,197,94,0.1)", color: "#22C55E" }
                    : { background: "rgba(239,68,68,0.1)", color: "#EF4444" }
                }
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {pending.length === 0 && resolved.length === approvals.length && (
        <div className="text-center py-16" style={{ color: "#475569" }}>
          <CheckCircle className="w-12 h-12 mx-auto mb-3" style={{ color: "#22C55E", opacity: 0.5 }} />
          <div className="text-sm">All approvals resolved</div>
        </div>
      )}
    </div>
  );
}
