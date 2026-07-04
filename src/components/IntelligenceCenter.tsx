import { useState, type MouseEvent } from "react";
import { Sparkles, Check, TrendingUp, Database } from "lucide-react";
import { AIRecommendation, AutonomousDecision, ServerNode } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface IntelligenceCenterProps {
  healthScore: number;
  activeNodes: ServerNode[];
  recommendations: AIRecommendation[];
  autonomousDecisions: AutonomousDecision[];
  onApproveRecommendation: (id: string) => Promise<void>;
}

export default function IntelligenceCenter({
  healthScore,
  activeNodes,
  recommendations,
  autonomousDecisions,
  onApproveRecommendation
}: IntelligenceCenterProps) {
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleApprove = async (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setApprovingId(id);
    await onApproveRecommendation(id);
    setApprovingId(null);
  };

  const avgNodeHealth = activeNodes.length
    ? Math.round(activeNodes.reduce((sum, n) => sum + n.health, 0) / activeNodes.length)
    : 0;

  const getUrgencyStyles = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-500/10 border-red-500/20 text-red-400";
      case "high":
        return "bg-amber-500/10 border-amber-500/20 text-amber-400";
      default:
        return "bg-zinc-800/50 border-zinc-700/20 text-[#A0A0A0]";
    }
  };

  return (
    <div className="space-y-8" id="intelligence-center-container">
      {/* Infrastructure Core Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core System Health */}
        <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-[#A0A0A0]">System Health</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="my-3">
            <span className="text-3xl font-sans font-light text-white tracking-tight">{healthScore}%</span>
            <p className="text-xs text-[#6F6F6F] mt-1.5 font-sans leading-relaxed">System operates with nominal scheduling balance.</p>
          </div>
          <div className="w-full bg-[#131313] h-1 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${healthScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-emerald-500 h-full rounded-full"
            />
          </div>
        </div>

        {/* AI Agent Concurrency */}
        <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-[#A0A0A0]">Response Time</span>
            <Sparkles size={12} className="text-purple-400" />
          </div>
          <div className="my-3">
            <span className="text-3xl font-sans font-light text-white tracking-tight">12.4ms</span>
            <p className="text-xs text-[#6F6F6F] mt-1.5 font-sans leading-relaxed">99.9th percentile metric for primary GPU cluster.</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-sans text-[#6F6F6F]">
            <TrendingUp size={11} className="text-[#6F6F6F]" />
            <span>Optimal latency mapping sustained</span>
          </div>
        </div>

        {/* Autonomous Integrity Coefficient */}
        <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-[#A0A0A0]">Infrastructure Health</span>
            <Database size={12} className="text-emerald-400" />
          </div>
          <div className="my-3">
            <span className="text-3xl font-sans font-light text-white tracking-tight">{avgNodeHealth}%</span>
            <p className="text-xs text-[#6F6F6F] mt-1.5 font-sans leading-relaxed">Average node integrity across {activeNodes.length} active nodes.</p>
          </div>
          <div className="flex items-center gap-1 text-xs font-sans text-emerald-400/90">
            <Check size={11} />
            <span>0 validation vulnerabilities</span>
          </div>
        </div>
      </div>

      {/* Main Intelligent Decisions & Approvals Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Pending Recommendations (Requires Operator Authorization) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-purple-400" />
              <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">AI Insights</h2>
            </div>
            <span className="text-xs font-sans text-[#6F6F6F]">({recommendations.length} items awaiting audit)</span>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {recommendations.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8 text-center bg-[#0D0D0D] border border-white/5 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2"
                >
                  <Check size={20} className="text-emerald-500/80" />
                  <span className="text-xs font-sans text-[#A0A0A0]">All core optimizations authorized and executed</span>
                  <p className="text-[11px] text-[#6F6F6F] max-w-xs font-sans">BLACK Core intelligence will queue new recommendations upon detection of capacity thresholds.</p>
                </motion.div>
              ) : (
                recommendations.map((rec) => {
                  const isExpanded = expandedId === rec.id;
                  return (
                    <motion.div
                      key={rec.id}
                      layoutId={`rec-card-${rec.id}`}
                      onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                      className={`p-5 bg-[#0D0D0D] border ${isExpanded ? 'border-purple-500/30' : 'border-white/5 hover:border-white/10'} rounded-2xl cursor-pointer transition-all duration-300 group overflow-hidden`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1 max-w-[70%]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-sans font-medium text-[#6F6F6F]">{rec.category}</span>
                            <span className={`px-1.5 py-0.5 border rounded text-[9px] font-sans font-medium ${getUrgencyStyles(rec.urgency)}`}>
                              {rec.urgency}
                            </span>
                          </div>
                          <h3 className="text-sm font-sans font-medium text-white group-hover:text-purple-300 transition-colors">
                            {rec.title}
                          </h3>
                          <span className="text-xs font-sans text-emerald-400 block pt-1">{rec.impact}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-[10px] font-sans text-[#6F6F6F] block">Confidence</span>
                            <span className="text-xs font-sans font-medium text-purple-400">{rec.aiConfidence}</span>
                          </div>
                          <button
                            onClick={(e) => handleApprove(rec.id, e)}
                            disabled={approvingId === rec.id}
                            className="px-3 py-1.5 bg-[#131313] hover:bg-purple-950/20 border border-white/5 hover:border-purple-500/30 disabled:opacity-40 rounded-xl text-xs font-sans font-medium text-white transition-all"
                          >
                            {approvingId === rec.id ? "Authorizing..." : "Approve"}
                          </button>
                        </div>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="mt-4 pt-4 border-t border-white/5"
                          >
                            <h4 className="text-xs font-sans font-medium text-[#A0A0A0] mb-1.5">AI Analytical Reasoning</h4>
                            <p className="text-xs text-[#A0A0A0] leading-relaxed font-sans">{rec.details}</p>
                            
                            <div className="mt-3 p-3 bg-black/40 border border-white/5 rounded-lg flex items-center justify-between text-[10px] font-sans text-[#6F6F6F]">
                              <span>Security Impact: Checked via Autonomous Sandbox</span>
                              <span>No downtime scheduled</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Running Autonomous Decisions Log (Immutable Ledger) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Agent Activity</h2>
            </div>
            <span className="text-xs font-sans text-emerald-400">On-Line</span>
          </div>

          <div className="bg-[#0D0D0D] border border-white/5 rounded-2xl p-5 space-y-4 max-h-[420px] overflow-y-auto">
            <div className="space-y-4">
              {autonomousDecisions.map((decision) => (
                <div key={decision.id} className="relative pl-4 border-l border-white/5 space-y-1 group">
                  {/* Timeline point */}
                  <div className="absolute left-[-3px] top-1.5 w-1.5 h-1.5 rounded-full bg-[#6F6F6F] group-hover:bg-purple-400 transition-colors" />
                  
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/80 font-medium">{decision.id}</span>
                    <span className="text-[#6F6F6F] font-sans">{decision.timestamp}</span>
                  </div>
                  
                  <p className="text-xs text-[#A0A0A0] font-sans">
                    {decision.action}
                  </p>
                  
                  <div className="text-[10px] font-sans text-[#6F6F6F] leading-tight flex items-center gap-1.5">
                    <span className="text-purple-400 font-medium">Trigger:</span>
                    <span>{decision.trigger}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
