import { Bell, AlertTriangle, CheckCircle, Info, Zap, X } from "lucide-react";
import { useState } from "react";

const initialNotifications = [
  { id: 1, type: "critical", title: "Kafka consumer lag critical — #0471", desc: "Consumer group 'orders-processor' lag reached 48,230 messages. AI agents responding.", time: "2m ago", read: false },
  { id: 2, type: "warning", title: "PostgreSQL connection pool at 87%", desc: "Connection utilization approaching saturation on db-primary. Remediation plan ready.", time: "12m ago", read: false },
  { id: 3, type: "success", title: "Incident #0469 resolved automatically", desc: "AI Service timeout issue resolved by Ejecutor agent. System back to normal.", time: "38m ago", read: false },
  { id: 4, type: "info", title: "Approval required: Scale backend replicas", desc: "Planificador has proposed scaling Eluxar Backend from 2 to 4 replicas. Review needed.", time: "1h ago", read: true },
  { id: 5, type: "success", title: "Postmortem generated: PM-2026-0090", desc: "Redactor has completed the postmortem for the PostgreSQL incident from May 30th.", time: "2h ago", read: true },
  { id: 6, type: "warning", title: "AI Service P99 latency elevated", desc: "Inference latency at 8.4s — approaching SLA limit of 10s. Monitoring closely.", time: "3h ago", read: true },
  { id: 7, type: "info", title: "Weekly analytics report available", desc: "BLACK Analytics has compiled this week's infrastructure health summary.", time: "6h ago", read: true },
  { id: 8, type: "success", title: "Auto-scaling completed — Redis", desc: "Redis cluster expanded from 3 to 5 nodes automatically based on memory pressure.", time: "8h ago", read: true },
];

const typeConfig: Record<string, { icon: any; color: string; bg: string }> = {
  critical: { icon: AlertTriangle, color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
  warning:  { icon: AlertTriangle, color: "#EAB308", bg: "rgba(234,179,8,0.1)" },
  success:  { icon: CheckCircle, color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  info:     { icon: Info, color: "#3B82F6", bg: "rgba(59,130,246,0.1)" },
};

export function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAll = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const dismiss = (id: number) => setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Notifications</h1>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAll}
            className="text-xs px-3 py-1.5 rounded-lg border transition-colors hover:opacity-80"
            style={{ color: "#3B82F6", borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)" }}
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map((n) => {
          const tc = typeConfig[n.type];
          const Icon = tc.icon;
          return (
            <div
              key={n.id}
              className="rounded-xl border p-4 flex items-start gap-3 transition-all"
              style={{
                background: n.read ? "#1E293B" : "rgba(59,130,246,0.04)",
                borderColor: n.read ? "#334155" : "rgba(59,130,246,0.2)",
              }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: tc.bg }}>
                <Icon className="w-4 h-4" style={{ color: tc.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-medium" style={{ color: n.read ? "#94A3B8" : "#F8FAFC" }}>{n.title}</div>
                  <button onClick={() => dismiss(n.id)} className="flex-shrink-0 text-[#475569] hover:text-[#94A3B8]">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs mt-0.5" style={{ color: "#475569" }}>{n.desc}</div>
                <div className="text-[10px] mt-1.5 flex items-center gap-1.5" style={{ color: "#475569" }}>
                  <span>{n.time}</span>
                  {!n.read && (
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3B82F6" }} />
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-20" style={{ color: "#94A3B8" }} />
            <div className="text-sm" style={{ color: "#475569" }}>No notifications</div>
          </div>
        )}
      </div>
    </div>
  );
}
