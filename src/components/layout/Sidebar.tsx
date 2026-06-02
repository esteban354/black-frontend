import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Server,
  AlertTriangle,
  Bot,
  CheckSquare,
  FileText,
  BarChart3,
  Bell,
  Settings,
  Zap,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/infrastructure", icon: Server, label: "Infrastructure" },
  { to: "/incidents", icon: AlertTriangle, label: "Incidents" },
  { to: "/ai-agents", icon: Bot, label: "AI Agents" },
  { to: "/approvals", icon: CheckSquare, label: "Approvals" },
  { to: "/postmortems", icon: FileText, label: "Postmortems" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/notifications", icon: Bell, label: "Notifications" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

const badgeCounts: Record<string, number> = {
  "/incidents": 3,
  "/approvals": 5,
  "/notifications": 8,
};

export function Sidebar() {
  return (
    <div
      className="w-60 flex-shrink-0 flex flex-col border-r"
      style={{ background: "#0B1120", borderColor: "#1E293B" }}
    >
      {/* Logo */}
      <div
        className="h-14 flex items-center px-5 border-b flex-shrink-0"
        style={{ borderColor: "#1E293B" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
            style={{ background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)" }}
          >
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <div>
            <span
              className="font-black tracking-[0.2em] text-base"
              style={{ color: "#F8FAFC" }}
            >
              BLACK
            </span>
            <div className="text-[8px] tracking-widest" style={{ color: "#3B82F6", marginTop: -2 }}>
              PLATFORM
            </div>
          </div>
        </div>
      </div>

      {/* Nav Section Label */}
      <div className="px-4 pt-5 pb-2">
        <span className="text-[10px] tracking-widest font-semibold uppercase" style={{ color: "#475569" }}>
          Navigation
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm group ${
                isActive
                  ? "text-white"
                  : "hover:bg-[#1E293B]"
              }`
            }
            style={({ isActive }) =>
              isActive
                ? {
                    background: "linear-gradient(90deg, rgba(59,130,246,0.2) 0%, rgba(59,130,246,0.05) 100%)",
                    borderLeft: "2px solid #3B82F6",
                    color: "#F8FAFC",
                  }
                : { color: "#94A3B8", borderLeft: "2px solid transparent" }
            }
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            <span className="flex-1">{item.label}</span>
            {badgeCounts[item.to] && (
              <span
                className="text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center"
                style={{ background: "#EF4444", color: "white" }}
              >
                {badgeCounts[item.to]}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* System Status Footer */}
      <div className="p-4 border-t flex-shrink-0" style={{ borderColor: "#1E293B" }}>
        <div
          className="rounded-lg p-3"
          style={{ background: "#1E293B" }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#22C55E" }} />
            <span className="text-xs font-medium" style={{ color: "#22C55E" }}>
              System Healthy
            </span>
          </div>
          <div className="text-[10px]" style={{ color: "#475569" }}>
            Last sync: 2s ago · v2.4.1
          </div>
        </div>
      </div>
    </div>
  );
}
