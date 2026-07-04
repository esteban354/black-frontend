import { useState, useEffect, useRef } from "react";
import { Bell, Filter, RefreshCcw } from "lucide-react";
import { alertsService, AlertDto } from "../services/alertsService";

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

const typeLabels: Record<string, string> = {
  LATENCY: "Latency Spike",
  ERROR_RATE: "Error Rate",
  CPU: "CPU Threshold",
  MEMORY: "Memory Leak",
};

interface Alert {
  id: string;
  type: string;
  severity: "critical" | "high" | "medium" | "low";
  timestamp: string;
  service: string;
  status: "active" | "acknowledged" | "resolved";
  message: string;
}

function mapAlert(dto: AlertDto): Alert {
  return {
    id: `ALT-${String(dto.id).padStart(3, "0")}`,
    type: typeLabels[dto.type] || dto.type,
    severity: dto.severity.toLowerCase() as Alert["severity"],
    timestamp: dto.triggeredAt,
    service: dto.serviceId,
    status: "active",
    message: `${dto.type} — threshold: ${dto.thresholdValue}, actual: ${dto.actualValue}`,
  };
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const mountedRef = useRef(true);

  const fetchAlerts = async () => {
    try {
      const dtos = await alertsService.getAll();
      if (!mountedRef.current) return;
      setAlerts(dtos.map(mapAlert));
      setError(null);
    } catch (err) {
      if (!mountedRef.current) return;
      setError(err instanceof Error ? err.message : "Failed to fetch alerts");
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    fetchAlerts();

    const interval = setInterval(fetchAlerts, 15000);
    return () => {
      mountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  const filteredAlerts = alerts.filter((a) => {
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <RefreshCcw size={16} className="text-[#6F6F6F] animate-spin" />
        <span className="ml-2 text-xs font-sans text-[#6F6F6F]">Loading alerts...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3">
        <p className="text-xs font-sans text-red-400">{error}</p>
        <button
          onClick={fetchAlerts}
          className="px-3 py-1.5 bg-[#131313] border border-white/5 rounded-lg text-xs font-sans text-white hover:bg-[#181818] transition-all"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Alerts</h2>
          <span className="text-xs font-sans text-[#6F6F6F]">({filteredAlerts.length} of {alerts.length})</span>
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
