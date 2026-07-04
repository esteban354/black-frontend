import { useOutletContext } from "react-router-dom";
import { motion } from "motion/react";
import { Activity } from "lucide-react";
import type { InfraContext } from "../components/layout/AppLayout";
import IntelligenceCenter from "../components/features/IntelligenceCenter";
import NodeGrid from "../components/features/NodeGrid";
import IncidentsPanel from "../components/features/IncidentsPanel";

export default function OperationsPage() {
  const { state, handleApproveRecommendation, handleResolveIncident } = useOutletContext<InfraContext>();
  const activeIncidents = state.incidents.filter(i => i.status !== "resolved");

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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

      <IntelligenceCenter
        healthScore={state.healthScore}
        activeNodes={state.activeNodes}
        recommendations={state.recommendations}
        autonomousDecisions={state.autonomousDecisions}
        onApproveRecommendation={handleApproveRecommendation}
      />

      <NodeGrid nodes={state.activeNodes} />

      <IncidentsPanel
        incidents={state.incidents}
        onResolveIncident={handleResolveIncident}
      />
    </>
  );
}
