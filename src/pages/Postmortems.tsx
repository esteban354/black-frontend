import { useState } from "react";
import { FileText, Clock, CheckCircle, ArrowLeft, AlertTriangle, Brain, Lightbulb, ArrowRight } from "lucide-react";

const postmortems = [
  {
    id: "PM-2026-0091",
    title: "Kafka Broker GC Pause — Consumer Lag Critical Event",
    service: "Apache Kafka",
    severity: "critical",
    date: "2026-05-31",
    duration: "18m 42s",
    resolvedAt: "16:47:12",
    impact: "Orders processing delayed for 18 minutes. Estimated ~4,200 orders affected. No data loss.",
    summary: "A Java GC stop-the-world pause of 2.4 seconds on Kafka broker-3 triggered a cascade partition leader election, causing the 'orders-processor' consumer group lag to reach 48,230 messages. BLACK AI agents detected, diagnosed, and executed remediation within 18 minutes with 92% confidence. Consumer group was scaled from 4 to 8 replicas and broker-3 GC settings were optimized.",
    rootCause: "Java heap pressure on broker-3 (Xmx configured at 4GB, actual usage 3.8GB) triggered a G1GC pause of 2,381ms. This caused broker-3 to temporarily lose ZooKeeper session, triggering partition leader elections across 7 partitions. The resulting rebalancing caused 3 consumer groups to restart, with 'orders-processor' being slowest to recover due to large session state.",
    timeline: [
      { time: "16:28:04", event: "GC pause detected on broker-3 (2,381ms)", type: "detect" },
      { time: "16:28:06", event: "ZooKeeper session timeout — broker-3 temporary offline", type: "warn" },
      { time: "16:28:09", event: "Partition leader elections started for 7 partitions", type: "warn" },
      { time: "16:28:14", event: "BLACK Detector raised P1 alert — lag threshold exceeded", type: "detect" },
      { time: "16:28:18", event: "Diagnosticador confirmed root cause with 94% confidence", type: "info" },
      { time: "16:28:28", event: "Remediation plan generated — human approval requested", type: "plan" },
      { time: "16:29:41", event: "SRE John Doe approved scale-out action", type: "approve" },
      { time: "16:30:05", event: "Ejecutor: Consumer group scaled to 8 replicas", type: "action" },
      { time: "16:31:20", event: "Ejecutor: broker-3 restarted with G1GC -Xmx8g", type: "action" },
      { time: "16:46:47", event: "Lag cleared — consumer group processing normally", type: "resolve" },
    ],
    actions: ["Scaled consumer group from 4 to 8 replicas", "Restarted broker-3 with G1GC settings (-Xmx8g)", "Increased ZooKeeper session timeout to 30s"],
    impact_detail: "4,200 orders experienced processing delays of 8-18 minutes. No orders were lost. Revenue impact: ~$12K in delayed order confirmations. SLA breach: 2 enterprise customers notified.",
    lessons: ["Kafka brokers require minimum 8GB heap for production workloads at current throughput", "Consumer group lag thresholds should trigger alerts at 10K messages, not 30K", "Broker GC pause monitoring was not enabled — added to observability stack"],
    recommendations: ["Upgrade all Kafka brokers to 16GB RAM within 30 days", "Implement consumer lag-based auto-scaling policy", "Enable JVM GC telemetry streaming to BLACK monitoring", "Add broker-level GC pause alert at 500ms"],
    aiAccuracy: 94,
    timeToDetect: "10s",
    timeToResolve: "18m 42s",
  },
  {
    id: "PM-2026-0090",
    title: "PostgreSQL Connection Pool Saturation",
    service: "PostgreSQL",
    severity: "warning",
    date: "2026-05-30",
    duration: "34m 15s",
    resolvedAt: "11:22:05",
    impact: "API latency increased 8x for 34 minutes. 3 backend pods experienced timeouts.",
    summary: "Connection pool exhaustion in PostgreSQL caused by N+1 query pattern in /api/events endpoint under increased traffic load. BLACK detected and resolved via pool size increase and query optimization recommendation.",
    rootCause: "A code deployment at 10:45 introduced an N+1 query pattern in the event listing endpoint, causing each API call to hold 7-15 DB connections for 340ms instead of 1 connection for 45ms. Combined with a 30% traffic increase from a marketing campaign, pool exhaustion occurred within 3 minutes.",
    timeline: [
      { time: "10:47:52", event: "Connection pool utilization crossed 80% threshold", type: "detect" },
      { time: "10:48:00", event: "Slow query count increased — 7 queries > 300ms", type: "warn" },
      { time: "10:48:15", event: "Diagnosticador identified N+1 pattern in /api/events", type: "info" },
      { time: "10:48:30", event: "Pool temporarily increased to 100 connections", type: "action" },
      { time: "11:05:00", event: "Dev team notified to fix N+1 query pattern", type: "plan" },
      { time: "11:20:44", event: "Query fix deployed — connection hold time normalized", type: "resolve" },
    ],
    actions: ["Pool size temporarily increased from 50 to 100 connections", "Alerting threshold lowered from 80% to 65%", "N+1 query fix deployed in backend v3.2.1"],
    impact_detail: "API p99 latency increased from 120ms to 940ms. 3 backend pods experienced cascading timeouts. No data loss or order failures.",
    lessons: ["Load testing must include DB connection analysis", "N+1 query detection should be part of CI pipeline", "Connection pool increase is a band-aid — always fix root query"],
    recommendations: ["Add N+1 query detection to pre-deployment checks", "Implement PgBouncer connection pooling", "Set up query performance regression tests"],
    aiAccuracy: 88,
    timeToDetect: "8s",
    timeToResolve: "34m 15s",
  },
  {
    id: "PM-2026-0089",
    title: "AI Service GPU Memory Fragmentation",
    service: "AI Service",
    severity: "info",
    date: "2026-05-28",
    duration: "7m 22s",
    resolvedAt: "14:59:44",
    impact: "Model inference timeout rate 2.3% for 7 minutes. No user-facing failures due to queuing.",
    summary: "GPU memory fragmentation on inference pods caused P99 latency to exceed SLA. Rolling restart resolved within 7 minutes.",
    rootCause: "Long-running inference processes caused GPU memory fragmentation over 72 hours of continuous operation without restart. Dynamic batching was not enabled for long-context requests, causing sequential processing bottlenecks.",
    timeline: [
      { time: "14:52:22", event: "P99 latency exceeded 5s SLA threshold", type: "detect" },
      { time: "14:52:35", event: "GPU memory fragmentation identified", type: "info" },
      { time: "14:53:00", event: "Rolling restart initiated on 2 inference pods", type: "action" },
      { time: "14:59:44", event: "Latency normalized — SLA restored", type: "resolve" },
    ],
    actions: ["Rolling restart of AI Service pods", "Enabled dynamic batching for long-context requests", "Added 72h automatic restart schedule"],
    impact_detail: "2.3% inference timeout rate. Affected requests were queued and processed within 90s of restart. Zero user-visible errors.",
    lessons: ["GPU inference services need periodic restarts to prevent memory fragmentation", "Dynamic batching is essential for variable-length inputs"],
    recommendations: ["Schedule weekly pod restarts during low-traffic windows", "Enable GPU memory monitoring with fragmentation alerts"],
    aiAccuracy: 91,
    timeToDetect: "13s",
    timeToResolve: "7m 22s",
  },
];

const severityColors: Record<string, { color: string; bg: string }> = {
  critical: { color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
  warning:  { color: "#EAB308", bg: "rgba(234,179,8,0.1)" },
  info:     { color: "#3B82F6", bg: "rgba(59,130,246,0.1)" },
};

const timelineColors: Record<string, string> = {
  detect: "#3B82F6", warn: "#EAB308", info: "#A78BFA",
  plan: "#06B6D4", approve: "#F59E0B", action: "#22C55E", resolve: "#22C55E",
};

export function Postmortems() {
  const [selected, setSelected] = useState<string | null>(null);
  const pm = postmortems.find((p) => p.id === selected);

  if (pm) {
    const sc = severityColors[pm.severity];
    return (
      <div className="space-y-4">
        {/* Back button */}
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
          style={{ color: "#94A3B8" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Postmortems
        </button>

        {/* Document Header */}
        <div className="rounded-xl border p-6" style={{ background: "#1E293B", borderColor: "#334155" }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs font-bold" style={{ color: "#475569" }}>{pm.id}</span>
                <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full" style={{ background: sc.bg, color: sc.color }}>
                  {pm.severity}
                </span>
                <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.1)", color: "#22C55E" }}>
                  Closed
                </span>
              </div>
              <h1 className="text-lg font-bold" style={{ color: "#F8FAFC" }}>{pm.title}</h1>
            </div>
            <div className="text-right text-xs space-y-1">
              <div style={{ color: "#475569" }}>Service: <span style={{ color: "#94A3B8" }}>{pm.service}</span></div>
              <div style={{ color: "#475569" }}>Date: <span style={{ color: "#94A3B8" }}>{pm.date}</span></div>
              <div style={{ color: "#475569" }}>Resolved: <span style={{ color: "#22C55E" }}>{pm.resolvedAt}</span></div>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Duration", value: pm.duration, color: "#EAB308" },
              { label: "Time to Detect", value: pm.timeToDetect, color: "#3B82F6" },
              { label: "Time to Resolve", value: pm.timeToResolve, color: "#22C55E" },
              { label: "AI Confidence", value: `${pm.aiAccuracy}%`, color: "#A78BFA" },
            ].map((k) => (
              <div key={k.label} className="rounded-lg p-3 text-center" style={{ background: "#0F172A" }}>
                <div className="text-lg font-bold" style={{ color: k.color }}>{k.value}</div>
                <div className="text-[10px]" style={{ color: "#475569" }}>{k.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Left */}
          <div className="space-y-4">
            {/* Executive Summary */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <FileText className="w-4 h-4" style={{ color: "#3B82F6" }} /> Executive Summary
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>{pm.summary}</p>
            </div>

            {/* Root Cause */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <Brain className="w-4 h-4" style={{ color: "#A78BFA" }} /> Root Cause
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>{pm.rootCause}</p>
            </div>

            {/* Timeline */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <Clock className="w-4 h-4" style={{ color: "#06B6D4" }} /> Full Timeline
              </h3>
              <div className="space-y-0">
                {pm.timeline.map((step, idx) => {
                  const color = timelineColors[step.type] || "#475569";
                  return (
                    <div key={idx} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: color }} />
                        {idx < pm.timeline.length - 1 && (
                          <div className="flex-1 w-px my-1" style={{ background: "#334155", minHeight: 16 }} />
                        )}
                      </div>
                      <div className="pb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono" style={{ color: "#475569" }}>{step.time}</span>
                        </div>
                        <div className="text-xs" style={{ color: "#94A3B8" }}>{step.event}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {/* Impact */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <AlertTriangle className="w-4 h-4" style={{ color: "#EAB308" }} /> Impact
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>{pm.impact_detail}</p>
            </div>

            {/* Actions Taken */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <CheckCircle className="w-4 h-4" style={{ color: "#22C55E" }} /> Actions Taken
              </h3>
              <div className="space-y-2">
                {pm.actions.map((a, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "#22C55E" }} />
                    <span className="text-xs" style={{ color: "#94A3B8" }}>{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Lessons */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <Lightbulb className="w-4 h-4" style={{ color: "#EAB308" }} /> Lessons Learned
              </h3>
              <div className="space-y-2">
                {pm.lessons.map((l, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#EAB308" }} />
                    <span className="text-xs" style={{ color: "#94A3B8" }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="rounded-xl border p-5" style={{ background: "#1E293B", borderColor: "#334155" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#F8FAFC" }}>
                <ArrowRight className="w-4 h-4" style={{ color: "#3B82F6" }} /> Future Recommendations
              </h3>
              <div className="space-y-2">
                {pm.recommendations.map((r, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#3B82F6" }} />
                    <span className="text-xs" style={{ color: "#94A3B8" }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Postmortems</h1>
        <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
          AI-generated incident reports · {postmortems.length} reports available
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Postmortems This Month", value: "12", color: "#3B82F6" },
          { label: "Avg Resolution Time", value: "14m 2s", color: "#22C55E" },
          { label: "Action Items Open", value: "8", color: "#EAB308" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-4" style={{ background: "#1E293B", borderColor: "#334155" }}>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: "#94A3B8" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {postmortems.map((pm) => {
          const sc = severityColors[pm.severity];
          return (
            <div
              key={pm.id}
              onClick={() => setSelected(pm.id)}
              className="rounded-xl border p-5 cursor-pointer hover:opacity-90 transition-all hover:border-[#475569]"
              style={{ background: "#1E293B", borderColor: "#334155" }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: sc.bg }}>
                    <FileText className="w-5 h-5" style={{ color: sc.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold" style={{ color: "#475569" }}>{pm.id}</span>
                      <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full" style={{ background: sc.bg, color: sc.color }}>
                        {pm.severity}
                      </span>
                      <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.1)", color: "#22C55E" }}>
                        Closed
                      </span>
                    </div>
                    <div className="font-semibold text-sm" style={{ color: "#F8FAFC" }}>{pm.title}</div>
                    <div className="text-xs mt-1" style={{ color: "#94A3B8" }}>{pm.impact}</div>
                  </div>
                </div>
                <div className="text-right text-xs flex-shrink-0 ml-4">
                  <div style={{ color: "#94A3B8" }}>{pm.date}</div>
                  <div className="mt-0.5" style={{ color: "#475569" }}>Duration: <span style={{ color: "#EAB308" }}>{pm.duration}</span></div>
                  <div className="mt-0.5" style={{ color: "#475569" }}>AI: <span style={{ color: "#A78BFA" }}>{pm.aiAccuracy}%</span></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
