import { NavLink } from "react-router-dom";

interface HeaderProps {
  currentTime: string;
  activeIncidents: number;
}

export default function Header({ currentTime, activeIncidents }: HeaderProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-lg transition-all duration-200 ${isActive ? 'bg-[#181818] text-white border border-white/5' : 'text-[#6F6F6F] hover:text-white'}`;

  return (
    <header className="sticky top-0 z-30 bg-[#060606]/90 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <NavLink to="/" className="text-sm font-sans font-semibold tracking-wide text-white">Black</NavLink>
          <span className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-[#A0A0A0]">v4.12</span>
        </div>
        <span className="text-white/20 hidden sm:inline">|</span>
        <div className="flex items-center gap-2 text-xs font-sans text-[#6F6F6F]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Clusters Nominal</span>
        </div>
      </div>

      <div className="flex items-center gap-1 bg-[#0D0D0D] border border-white/5 rounded-xl p-1 text-xs font-sans font-medium flex-wrap">
        <NavLink to="/operations" className={navLinkClass}>
          Operations
        </NavLink>
        <NavLink to="/intelligence" className={navLinkClass}>
          AI Intelligence
        </NavLink>
        <NavLink
          to="/incidents"
          className={({ isActive }) =>
            `px-3 py-1.5 rounded-lg transition-all duration-200 relative ${isActive ? 'bg-[#181818] text-white border border-white/5' : 'text-[#6F6F6F] hover:text-white'}`
          }
        >
          Incidents
          {activeIncidents > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500" />
          )}
        </NavLink>
        <NavLink to="/nodes" className={navLinkClass}>
          Nodes Map
        </NavLink>
        <NavLink to="/alerts" className={navLinkClass}>
          Alerts
        </NavLink>
        <NavLink to="/metrics" className={navLinkClass}>
          Metrics
        </NavLink>
        <NavLink to="/agents" className={navLinkClass}>
          Agents
        </NavLink>
        <NavLink to="/settings" className={navLinkClass}>
          Settings
        </NavLink>
        <NavLink to="/audit-log" className={navLinkClass}>
          Audit Log
        </NavLink>
      </div>

      <div className="flex items-center gap-4 text-xs font-mono text-[#6F6F6F] hidden md:flex">
        <span>{currentTime}</span>
      </div>
    </header>
  );
}
