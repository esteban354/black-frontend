import { useLocation, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, RefreshCcw } from "lucide-react";
import { useInfraState } from "../../hooks/useInfraState";
import Header from "./Header";
import CommandPalette from "../features/CommandPalette";
import ErrorBoundary from "../common/ErrorBoundary";
import ToastContainer from "../common/Toast";
import type { InfraState } from "../../types";

export interface InfraContext {
  state: InfraState;
  handleApproveRecommendation: (id: string) => Promise<void>;
  handleResolveIncident: (id: string) => Promise<void>;
}

export default function AppLayout() {
  const {
    state, loading, error, currentTime, resetting,
    fetchState, handleApproveRecommendation, handleResolveIncident, handleResetSimulation,
  } = useInfraState();
  const location = useLocation();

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
          onClick={() => fetchState()}
          className="px-4 py-2 bg-[#131313] hover:bg-[#181818] border border-white/5 hover:border-white/10 rounded-xl text-xs font-sans font-medium text-white transition-all mt-2"
        >
          Retry Connection Protocol
        </button>
      </div>
    );
  }

  const activeIncidents = state.incidents.filter(i => i.status !== "resolved");

  const contextValue: InfraContext = {
    state,
    handleApproveRecommendation,
    handleResolveIncident,
  };

  return (
    <ErrorBoundary>
      <ToastContainer />
      <div className="min-h-screen bg-[#060606] text-white flex flex-col font-sans selection:bg-purple-950 selection:text-purple-200">
        <Header currentTime={currentTime} activeIncidents={activeIncidents.length} />
        <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 py-8 space-y-12">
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
              <CommandPalette onRefresh={fetchState} />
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
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="space-y-12"
            >
              <Outlet context={contextValue} />
            </motion.div>
          </AnimatePresence>
        </main>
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
