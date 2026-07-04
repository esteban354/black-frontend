import { useState, useEffect, useRef } from "react";
import { 
  Sparkles, ShieldAlert, RefreshCcw, 
  Activity
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NavLink, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { InfraState } from "./types";
import CommandPalette from "./components/CommandPalette";
import IntelligenceCenter from "./components/IntelligenceCenter";
import NodeGrid from "./components/NodeGrid";
import IncidentsPanel from "./components/IncidentsPanel";
import ErrorBoundary from "./components/ErrorBoundary";
import ToastContainer from "./components/Toast";

export default function App() {
  const [state, setState] = useState<InfraState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [resetting, setResetting] = useState(false);
  const mountedRef = useRef(true);
  const location = useLocation();

  // Fetch initial telemetry state from server
  const fetchState = async () => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Por ahora se deja un estado vacío para evitar que la app crashee.
    // Ejemplo: const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/infra`);
    if (!mountedRef.current) return;
    setState({
      healthScore: 0,
      activeNodes: [],
      incidents: [],
      autonomousDecisions: [],
      recommendations: [],
    });
    setError(null);
    if (mountedRef.current) setLoading(false);
  };

  useEffect(() => {
    mountedRef.current = true;
    fetchState();
    
    const interval = setInterval(fetchState, 30000);
    return () => {
      mountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  // Update clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toISOString().replace("T", " ").substring(0, 19) + " UTC");
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  // Handle recommendation approvals
  const handleApproveRecommendation = async (id: string) => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/approve-recommendation
    console.log("TODO: Approve recommendation", id);
  };

  // Handle resolving incidents
  const handleResolveIncident = async (id: string) => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/resolve-incident
    console.log("TODO: Resolve incident", id);
  };

  // Reset demo state back to default
  const handleResetSimulation = async () => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/reset
    setResetting(true);
    setState({
      healthScore: 0,
      activeNodes: [],
      incidents: [],
      autonomousDecisions: [],
      recommendations: [],
    });
    setResetting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-2 h-2 bg-white rounded-full"
          />
          <span className="text-xs font-sans font-medium tracking-tight text-white/80">Black Core Initializing</span>
        </div>
        <p className="text-xs font-sans text-[#6F6F6F]">Establishing secure tunnel, verifying signatures...</p>
      </div>
    );
  }

  if (error || !state) {
    return (
      <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center gap-4 p-6 text-center">
        <ShieldAlert size={32} className="text-red-500" />
        <h1 className="text-sm font-sans font-medium text-white">Infrastructure Offline</h1>
        <p className="text-xs text-[#A0A0A0] max-w-md font-sans leading-relaxed">
          {error || "Unable to communicate with the Black Core services. Ensure the server is actively listening."}
        </p>
        <button 
          onClick={() => { setLoading(true); fetchState(); }}
          className="px-4 py-2 bg-[#131313] hover:bg-[#181818] border border-white/5 hover:border-white/10 rounded-xl text-xs font-sans font-medium text-white transition-all mt-2"
        >
          Retry Connection Protocol
        </button>
      </div>
    );
  }

  const activeIncidents = state.incidents.filter(i => i.status !== "resolved");

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-lg transition-all duration-200 ${isActive ? 'bg-[#181818] text-white border border-white/5' : 'text-[#6F6F6F] hover:text-white'}`;

  return (
    <ErrorBoundary>
    <ToastContainer />
    <div className="min-h-screen bg-[#060606] text-white flex flex-col font-sans selection:bg-purple-950 selection:text-purple-200">
      
      {/* 1. Header / Navigation Rail */}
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

        {/* Dynamic Contextual Navigation Menu */}
        <div className="flex items-center gap-1 bg-[#0D0D0D] border border-white/5 rounded-xl p-1 text-xs font-sans font-medium">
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
            {activeIncidents.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500" />
            )}
          </NavLink>
          <NavLink to="/nodes" className={navLinkClass}>
            Nodes Map
          </NavLink>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#6F6F6F] hidden md:flex">
          <span>{currentTime}</span>
        </div>
      </header>

      {/* 2. Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 py-8 space-y-12">
        
        {/* Dynamic Welcome & Top Panel */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-xl font-sans font-light tracking-tight text-white mb-1.5">
              Autonomous AI Systems Operating Environment
            </h1>
            <p className="text-xs text-[#A0A0A0] max-w-2xl leading-relaxed">
              Continuous monitoring of distributed inference routers, core database clusters, vector databases, and agent container lifecycles.
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Command Palette Trigger */}
            <CommandPalette onRefresh={fetchState} />

            {/* Reset Simulation Button */}
            <button
              onClick={handleResetSimulation}
              disabled={resetting}
              title="Reset Simulation Data"
              className="p-3 bg-[#0D0D0D] hover:bg-[#131313] border border-white/5 hover:border-white/10 rounded-xl transition-all text-[#6F6F6F] hover:text-white disabled:opacity-50"
            >
              <RefreshCcw size={14} className={resetting ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* 3. Render View According to Route */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-12"
              >
                {/* Visualizer section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Intelligence Quickview */}
                  <div className="lg:col-span-2 p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Activity size={14} className="text-[#A0A0A0]" />
                        <span className="text-xs font-sans font-medium text-[#A0A0A0]">Cluster Heartbeat Signals</span>
                      </div>
                      <span className="text-xs font-sans text-emerald-400">99.99% nominal accuracy</span>
                    </div>

                    <div className="flex-1 flex items-end justify-between gap-1 h-[100px] select-none">
                      {/* Premium Custom Sparkline representation */}
                      {[32, 45, 41, 38, 55, 62, 59, 44, 48, 52, 60, 58, 64, 72, 68, 80, 85, 78, 92, 88, 96, 94].map((height, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end h-full">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.8, delay: i * 0.02, ease: "easeOut" }}
                            className={`w-full rounded-t-sm transition-colors duration-300 ${i === 20 ? 'bg-amber-400' : 'bg-white/10 hover:bg-white/20'}`}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-sans text-[#6F6F6F] mt-4 border-t border-white/5 pt-3">
                      <span>US-West (H100 Nodes Pool): 85% Concurrency</span>
                      <span>15:00 UTC Peak Cycle Window</span>
                    </div>
                  </div>

                  {/* Right Column: Health gauge & Critical Alerts indicator */}
                  <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="text-xs font-sans font-medium text-[#A0A0A0]">Anomaly Detection</span>
                      <span className="text-xs font-sans text-[#6F6F6F]">Real-time Guard</span>
                    </div>

                    <div className="my-4 text-center">
                      <span className="text-4xl font-sans font-light text-white tracking-tight">
                        {activeIncidents.length}
                      </span>
                      <p className="text-xs font-sans text-[#6F6F6F] mt-1">Active system alerts detected</p>
                    </div>

                    <div className="space-y-2">
                      {activeIncidents.length > 0 ? (
                        <div className="flex items-center gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-400 font-sans font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                          <span>Requires container rollover (INC-8842)</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-sans font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>No anomalous behaviors isolated</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Intelligence Center Module */}
                <IntelligenceCenter 
                  healthScore={state.healthScore} 
                  activeNodes={state.activeNodes}
                  recommendations={state.recommendations}
                  autonomousDecisions={state.autonomousDecisions}
                  onApproveRecommendation={handleApproveRecommendation}
                />

                {/* Infrastructure Node Operations Grid */}
                <NodeGrid nodes={state.activeNodes} />

                {/* Incidents Outage Panel */}
                <IncidentsPanel 
                  incidents={state.incidents} 
                  onResolveIncident={handleResolveIncident}
                />
              </motion.div>
            } />
            <Route path="/operations" element={
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-12"
              >
                {/* Visualizer section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Intelligence Quickview */}
                  <div className="lg:col-span-2 p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Activity size={14} className="text-[#A0A0A0]" />
                        <span className="text-xs font-sans font-medium text-[#A0A0A0]">Cluster Heartbeat Signals</span>
                      </div>
                      <span className="text-xs font-sans text-emerald-400">99.99% nominal accuracy</span>
                    </div>

                    <div className="flex-1 flex items-end justify-between gap-1 h-[100px] select-none">
                      {[32, 45, 41, 38, 55, 62, 59, 44, 48, 52, 60, 58, 64, 72, 68, 80, 85, 78, 92, 88, 96, 94].map((height, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end h-full">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.8, delay: i * 0.02, ease: "easeOut" }}
                            className={`w-full rounded-t-sm transition-colors duration-300 ${i === 20 ? 'bg-amber-400' : 'bg-white/10 hover:bg-white/20'}`}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-sans text-[#6F6F6F] mt-4 border-t border-white/5 pt-3">
                      <span>US-West (H100 Nodes Pool): 85% Concurrency</span>
                      <span>15:00 UTC Peak Cycle Window</span>
                    </div>
                  </div>

                  {/* Right Column: Health gauge & Critical Alerts indicator */}
                  <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="text-xs font-sans font-medium text-[#A0A0A0]">Anomaly Detection</span>
                      <span className="text-xs font-sans text-[#6F6F6F]">Real-time Guard</span>
                    </div>

                    <div className="my-4 text-center">
                      <span className="text-4xl font-sans font-light text-white tracking-tight">
                        {activeIncidents.length}
                      </span>
                      <p className="text-xs font-sans text-[#6F6F6F] mt-1">Active system alerts detected</p>
                    </div>

                    <div className="space-y-2">
                      {activeIncidents.length > 0 ? (
                        <div className="flex items-center gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-400 font-sans font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                          <span>Requires container rollover (INC-8842)</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-sans font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>No anomalous behaviors isolated</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Intelligence Center Module */}
                <IntelligenceCenter 
                  healthScore={state.healthScore} 
                  activeNodes={state.activeNodes}
                  recommendations={state.recommendations}
                  autonomousDecisions={state.autonomousDecisions}
                  onApproveRecommendation={handleApproveRecommendation}
                />

                {/* Infrastructure Node Operations Grid */}
                <NodeGrid nodes={state.activeNodes} />

                {/* Incidents Outage Panel */}
                <IncidentsPanel 
                  incidents={state.incidents} 
                  onResolveIncident={handleResolveIncident}
                />
              </motion.div>
            } />
            <Route path="/intelligence" element={
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-12"
              >
                <IntelligenceCenter 
                  healthScore={state.healthScore} 
                  activeNodes={state.activeNodes}
                  recommendations={state.recommendations}
                  autonomousDecisions={state.autonomousDecisions}
                  onApproveRecommendation={handleApproveRecommendation}
                />
              </motion.div>
            } />
            <Route path="/incidents" element={
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-12"
              >
                <IncidentsPanel 
                  incidents={state.incidents} 
                  onResolveIncident={handleResolveIncident}
                />
              </motion.div>
            } />
            <Route path="/nodes" element={
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-12"
              >
                <NodeGrid nodes={state.activeNodes} />
              </motion.div>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>

      </main>

      {/* 4. Footer Console Bar */}
      <footer className="border-t border-white/5 py-6 px-6 md:px-12 bg-[#0A0A0A] text-xs font-sans text-[#6F6F6F] flex flex-col md:flex-row items-center justify-between gap-4 mt-12">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-white/80">Black Core connected</span>
          </div>
          <span>•</span>
          <span>Security Status: ISO-27001 Autonomous Compliance Active</span>
          <span>•</span>
          <span className="font-mono">Latency: 12.4ms</span>
        </div>
        <div className="flex items-center gap-2 text-right">
          <span>AI operations managed server-side with Gemini 2.5 Flash</span>
        </div>
      </footer>

    </div>
    </ErrorBoundary>
  );
}
