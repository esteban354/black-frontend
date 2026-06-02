import { Search, Bell, ChevronDown, Circle, Shield, Activity } from "lucide-react";

export function Header() {
  return (
    <header
      className="h-14 flex items-center gap-4 px-6 border-b flex-shrink-0"
      style={{ background: "#0B1120", borderColor: "#1E293B" }}
    >
      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#475569" }} />
        <input
          type="text"
          placeholder="Search services, incidents, logs..."
          className="w-full pl-9 pr-10 py-1.5 rounded-lg text-sm border focus:outline-none transition-colors"
          style={{
            background: "#1E293B",
            color: "#F8FAFC",
            borderColor: "#334155",
            caretColor: "#3B82F6",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3B82F6")}
          onBlur={(e) => (e.target.style.borderColor = "#334155")}
        />
        <kbd
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] rounded px-1 py-0.5"
          style={{ color: "#475569", border: "1px solid #334155" }}
        >
          ⌘K
        </kbd>
      </div>

      {/* System Status */}
      <div
        className="hidden md:flex items-center gap-2 rounded-lg px-3 py-1.5 border"
        style={{ background: "rgba(34,197,94,0.05)", borderColor: "rgba(34,197,94,0.2)" }}
      >
        <Activity className="w-3.5 h-3.5" style={{ color: "#22C55E" }} />
        <span className="text-xs font-medium" style={{ color: "#22C55E" }}>
          All Systems Operational
        </span>
        <Circle className="w-1.5 h-1.5 fill-current" style={{ color: "#22C55E" }} />
      </div>

      {/* Org Selector */}
      <button
        className="hidden lg:flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm border hover:opacity-90 transition-opacity"
        style={{ background: "#1E293B", borderColor: "#334155", color: "#F8FAFC" }}
      >
        <Shield className="w-3.5 h-3.5" style={{ color: "#3B82F6" }} />
        <span>Eluxar Corp</span>
        <ChevronDown className="w-3 h-3" style={{ color: "#94A3B8" }} />
      </button>

      {/* Notifications */}
      <button
        className="relative w-9 h-9 rounded-lg flex items-center justify-center border hover:opacity-90 transition-opacity"
        style={{ background: "#1E293B", borderColor: "#334155" }}
      >
        <Bell className="w-4 h-4" style={{ color: "#94A3B8" }} />
        <span
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] text-white flex items-center justify-center font-bold"
          style={{ background: "#EF4444" }}
        >
          3
        </span>
      </button>

      {/* User */}
      <button
        className="flex items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-[#1E293B] transition-colors"
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ background: "linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)" }}
        >
          JD
        </div>
        <div className="hidden lg:block text-left">
          <div className="text-xs font-medium" style={{ color: "#F8FAFC" }}>
            John Doe
          </div>
          <div className="text-[10px]" style={{ color: "#94A3B8" }}>
            SRE Lead
          </div>
        </div>
        <ChevronDown className="w-3 h-3 hidden lg:block" style={{ color: "#94A3B8" }} />
      </button>
    </header>
  );
}
