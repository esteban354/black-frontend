import { useState } from "react";
import { ClipboardList, Search } from "lucide-react";

interface AuditEntry {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  entity: string;
  details: string;
}

const mockAuditLog: AuditEntry[] = [
  { id: "AUD-001", user: "operator@black.io", action: "APPROVE_RECOMMENDATION", timestamp: "2026-07-04T10:30:00Z", entity: "REC-302", details: "Approved autoscale GPU pool h100-cluster-02" },
  { id: "AUD-002", user: "system", action: "AUTONOMOUS_MITIGATION", timestamp: "2026-07-04T10:28:00Z", entity: "INC-8842", details: "Initiated container rollover on agent-executor-v4-west" },
  { id: "AUD-003", user: "admin@black.io", action: "RESOLVE_INCIDENT", timestamp: "2026-07-04T10:15:00Z", entity: "INC-8843", details: "Resolved high connection latency on auth-service" },
  { id: "AUD-004", user: "system", action: "SCALE_RESOURCE", timestamp: "2026-07-04T10:00:00Z", entity: "vector-index-main", details: "Scaled vector-index-main by +2 replicas" },
  { id: "AUD-005", user: "operator@black.io", action: "CONFIG_CHANGE", timestamp: "2026-07-04T09:45:00Z", entity: "rate-limit-config", details: "Updated rate limit for /api/v1/auth from 10k to 15k" },
  { id: "AUD-006", user: "system", action: "CERTIFICATE_ROTATION", timestamp: "2026-07-04T09:00:00Z", entity: "edge-router-01", details: "Rotated SSL certificates ahead of expiry" },
  { id: "AUD-007", user: "admin@black.io", action: "RESET_SIMULATION", timestamp: "2026-07-04T08:30:00Z", entity: "infra-state", details: "Reset infrastructure metrics to simulation defaults" },
  { id: "AUD-008", user: "system", action: "AI_RECOMMENDATION", timestamp: "2026-07-04T08:00:00Z", entity: "REC-303", details: "Generated recommendation: Isolate network segment subnet-internal-dev" },
  { id: "AUD-009", user: "operator@black.io", action: "VIEW_DIAGNOSTICS", timestamp: "2026-07-04T07:45:00Z", entity: "core-compute-cluster", details: "Viewed deep diagnostics for core-compute-cluster" },
  { id: "AUD-010", user: "system", action: "HEALTH_CHECK", timestamp: "2026-07-04T07:00:00Z", entity: "all-nodes", details: "Routine health check completed: 47/47 nodes nominal" },
  { id: "AUD-011", user: "admin@black.io", action: "UPDATE_SETTINGS", timestamp: "2026-07-04T06:30:00Z", entity: "thresholds", details: "Updated CPU alert threshold from 85% to 90%" },
  { id: "AUD-012", user: "operator@black.io", action: "EXECUTE_COMMAND", timestamp: "2026-07-04T06:00:00Z", entity: "command-palette", details: "Executed: /rebalance core-cluster" },
];

const actionStyles: Record<string, string> = {
  APPROVE_RECOMMENDATION: "text-purple-400",
  AUTONOMOUS_MITIGATION: "text-amber-400",
  RESOLVE_INCIDENT: "text-emerald-400",
  SCALE_RESOURCE: "text-blue-400",
  CONFIG_CHANGE: "text-[#A0A0A0]",
  CERTIFICATE_ROTATION: "text-cyan-400",
  RESET_SIMULATION: "text-red-400",
  AI_RECOMMENDATION: "text-purple-400",
  VIEW_DIAGNOSTICS: "text-[#A0A0A0]",
  HEALTH_CHECK: "text-emerald-400",
  UPDATE_SETTINGS: "text-[#A0A0A0]",
  EXECUTE_COMMAND: "text-amber-400",
};

export default function AuditLogPage() {
  const [search, setSearch] = useState("");

  const filtered = mockAuditLog.filter((e) =>
    e.user.toLowerCase().includes(search.toLowerCase()) ||
    e.action.toLowerCase().includes(search.toLowerCase()) ||
    e.entity.toLowerCase().includes(search.toLowerCase()) ||
    e.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Audit Log</h2>
          <span className="text-xs font-sans text-[#6F6F6F]">{filtered.length} events</span>
        </div>
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F6F6F]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search audit log..."
            className="w-56 pl-8 pr-3 py-1.5 bg-[#0D0D0D] border border-white/5 rounded-xl text-xs font-sans text-white placeholder-[#6F6F6F] focus:outline-none focus:border-white/10"
          />
        </div>
      </div>

      <div className="bg-[#0D0D0D] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-xs font-sans">
          <thead>
            <tr className="border-b border-white/5 text-[#6F6F6F] font-medium">
              <th className="text-left px-5 py-3 font-medium">ID</th>
              <th className="text-left px-5 py-3 font-medium">User</th>
              <th className="text-left px-5 py-3 font-medium">Action</th>
              <th className="text-left px-5 py-3 font-medium">Entity</th>
              <th className="text-left px-5 py-3 font-medium">Details</th>
              <th className="text-left px-5 py-3 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <tr key={entry.id} className="border-b border-white/5 hover:bg-[#111111] transition-colors">
                <td className="px-5 py-3 text-purple-400 font-mono text-[10px]">{entry.id}</td>
                <td className="px-5 py-3 text-white">{entry.user}</td>
                <td className="px-5 py-3">
                  <span className={`text-[10px] font-mono font-medium ${actionStyles[entry.action] || "text-[#A0A0A0]"}`}>
                    {entry.action}
                  </span>
                </td>
                <td className="px-5 py-3 text-[#A0A0A0] font-mono text-[10px]">{entry.entity}</td>
                <td className="px-5 py-3 text-[#A0A0A0] max-w-[300px] truncate">{entry.details}</td>
                <td className="px-5 py-3 text-[#6F6F6F] font-mono text-[10px]">{entry.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
