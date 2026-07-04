import { useState } from "react";
import { Bell, Filter } from "lucide-react";

interface Alert {
  id: string;
  type: string;
  severity: "critical" | "high" | "medium" | "low";
  timestamp: string;
  service: string;
  status: "active" | "acknowledged" | "resolved";
  message: string;
}

const mockAlerts: Alert[] = [
  { id: "ALT-001", type: "CPU Threshold", severity: "critical", timestamp: "2026-07-04T10:23:00Z", service: "core-compute-cluster", status: "active", message: "CPU usage exceeded 95% for 5 minutes" },
  { id: "ALT-002", type: "Memory Leak", severity: "high", timestamp: "2026-07-04T09:45:00Z", service: "agent-executor-v4", status: "active", message: "Heap memory growing at 12MB/min" },
  { id: "ALT-003", type: "Latency Spike", severity: "high", timestamp: "2026-07-04T08:30:00Z", service: "edge-router-01", status: "acknowledged", message: "P99 latency > 500ms on /api/v1/auth" },
  { id: "ALT-004", type: "Disk Space", severity: "medium", timestamp: "2026-07-04T07:15:00Z", service: "db-replica-tokyo", status: "active", message: "Disk usage at 82% on /data volume" },
  { id: "ALT-005", type: "Connection Pool", severity: "medium", timestamp: "2026-07-04T06:00:00Z", service: "vector-index-main", status: "resolved", message: "Connection pool exhausted (max 200 reached)" },
  { id: "ALT-006", type: "Certificate Expiry", severity: "low", timestamp: "2026-07-03T22:00:00Z", service: "auth-service", status: "resolved", message: "SSL certificate expires in 7 days" },
  { id: "ALT-007", type: "Network Partition", severity: "critical", timestamp: "2026-07-03T18:30:00Z", service: "subnet-internal-dev", status: "acknowledged", message: "Unusual traffic pattern detected on port 8443" },
];

const severityStyles: Record<string, string> = {
  critical: "bg-red-500/10 border-red-500/20 text-red-400",
  high: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  medium: "bg-zinc-800/50 border-zinc-700/20 text-[#A0A0A0]",
  low: "bg-zinc-800/30 border-zinc-700/10 text-[#6F6F6F]",
};

const statusStyles: Record<string, string> = {
  active: "bg-red-500/10 border-red-500/20 text-red-400",
  acknowledged: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  resolved: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
};

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredAlerts = mockAlerts.filter((a) => {
    if (severityFilter !== "all" && a.severity !== severityFilter) return false;
    if (statusFilter !== "all" && a.status !== statusFilter) return false;
    return true;
  });

  const FilterButton = ({ label, value, current, onClick }: { label: string; value: string; current: string; onClick: (v: string) => void }) => (
    <button
      onClick={() => onClick(value)}
      className={`px-2.5 py-1 rounded-lg text-[10px] font-sans font-medium transition-all ${
        current === value
          ? "bg-[#181818] text-white border border-white/5"
          : "text-[#6F6F6F] hover:text-white"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Alerts</h2>
          <span className="text-xs font-sans text-[#6F6F6F]">({filteredAlerts.length} of {mockAlerts.length})</span>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={12} className="text-[#6F6F6F]" />
          <div className="flex items-center gap-1 bg-[#0D0D0D] border border-white/5 rounded-lg p-0.5 text-xs font-sans font-medium">
            <span className="text-[10px] font-sans text-[#6F6F6F] px-1">Severity:</span>
            <FilterButton label="All" value="all" current={severityFilter} onClick={setSeverityFilter} />
            <FilterButton label="Critical" value="critical" current={severityFilter} onClick={setSeverityFilter} />
            <FilterButton label="High" value="high" current={severityFilter} onClick={setSeverityFilter} />
            <FilterButton label="Medium" value="medium" current={severityFilter} onClick={setSeverityFilter} />
            <FilterButton label="Low" value="low" current={severityFilter} onClick={setSeverityFilter} />
          </div>
          <div className="flex items-center gap-1 bg-[#0D0D0D] border border-white/5 rounded-lg p-0.5 text-xs font-sans font-medium">
            <span className="text-[10px] font-sans text-[#6F6F6F] px-1">Status:</span>
            <FilterButton label="All" value="all" current={statusFilter} onClick={setStatusFilter} />
            <FilterButton label="Active" value="active" current={statusFilter} onClick={setStatusFilter} />
            <FilterButton label="Ack" value="acknowledged" current={statusFilter} onClick={setStatusFilter} />
            <FilterButton label="Resolved" value="resolved" current={statusFilter} onClick={setStatusFilter} />
          </div>
        </div>
      </div>

      <div className="bg-[#0D0D0D] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-xs font-sans">
          <thead>
            <tr className="border-b border-white/5 text-[#6F6F6F] font-medium">
              <th className="text-left px-5 py-3 font-medium">ID</th>
              <th className="text-left px-5 py-3 font-medium">Type</th>
              <th className="text-left px-5 py-3 font-medium">Severity</th>
              <th className="text-left px-5 py-3 font-medium">Service</th>
              <th className="text-left px-5 py-3 font-medium">Message</th>
              <th className="text-left px-5 py-3 font-medium">Timestamp</th>
              <th className="text-left px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlerts.map((alert) => (
              <tr key={alert.id} className="border-b border-white/5 hover:bg-[#111111] transition-colors">
                <td className="px-5 py-3 text-purple-400 font-mono text-[10px]">{alert.id}</td>
                <td className="px-5 py-3 text-white">{alert.type}</td>
                <td className="px-5 py-3">
                  <span className={`px-1.5 py-0.5 border rounded text-[10px] font-sans font-medium uppercase ${severityStyles[alert.severity]}`}>
                    {alert.severity}
                  </span>
                </td>
                <td className="px-5 py-3 text-[#A0A0A0] font-mono text-[10px]">{alert.service}</td>
                <td className="px-5 py-3 text-[#A0A0A0] max-w-[260px] truncate">{alert.message}</td>
                <td className="px-5 py-3 text-[#6F6F6F] font-mono text-[10px]">{alert.timestamp}</td>
                <td className="px-5 py-3">
                  <span className={`px-1.5 py-0.5 border rounded text-[10px] font-sans font-medium ${statusStyles[alert.status]}`}>
                    {alert.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
