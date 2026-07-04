import { useState } from "react";
import { ShieldAlert, Sparkles, Check, ChevronDown, Play, Terminal, AlertTriangle, RefreshCcw } from "lucide-react";
import { Incident } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface IncidentsPanelProps {
  incidents: Incident[];
  onResolveIncident: (id: string) => Promise<void>;
}

export default function IncidentsPanel({ incidents, onResolveIncident }: IncidentsPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [playbook, setPlaybook] = useState<string | null>(null);
  const [isLoadingPlaybook, setIsLoadingPlaybook] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);

  const handleExpand = async (incident: Incident) => {
    if (expandedId === incident.id) {
      setExpandedId(null);
      setPlaybook(null);
      return;
    }

    setExpandedId(incident.id);
    setPlaybook(null);
    setExecutionLogs([]);

    if (incident.autoResolutionReady) {
      setIsLoadingPlaybook(true);
      // TODO: Conectar con el backend real (api-gateway en :8080)
      // Ejemplo: fetch(`${import.meta.env.VITE_API_BASE_URL}/api/analyze`, { method: "POST", body: JSON.stringify({ incident }) })
      setPlaybook("### INFO\nBackend connection not configured yet. The AI playbook will be fetched from the real API.");
      setIsLoadingPlaybook(false);
    }
  };

  const handleExecuteMitigation = async (incident: Incident) => {
    setIsExecuting(true);
    setExecutionLogs(["[SYSTEM] Initializing secure telemetry tunnel...", "[SYSTEM] Fetching dry-dock authorization tokens..."]);

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    await sleep(800);
    setExecutionLogs((prev) => [...prev, "[AUTONOMOUS] Verifying system container signature...", "[AUTONOMOUS] Isolating node socket..."]);
    
    await sleep(800);
    setExecutionLogs((prev) => [...prev, "[PLAYBOOK] Swapping thread pools and recycling processes...", "[PLAYBOOK] Verifying active telemetry ping..."]);

    await sleep(800);
    setExecutionLogs((prev) => [...prev, "[SUCCESS] Container swapped. Heap pressure reclaimed.", "[SUCCESS] Health score returning to nominal vectors."]);

    await sleep(600);
    await onResolveIncident(incident.id);
    setIsExecuting(false);
    setExpandedId(null);
    setPlaybook(null);
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 border-red-500/20 text-red-400";
      case "high":
        return "bg-amber-500/10 border-amber-500/20 text-amber-400";
      default:
        return "bg-zinc-800/40 border-white/5 text-[#A0A0A0]";
    }
  };

  return (
    <div className="space-y-6" id="incidents-panel-container">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Active Incidents</h2>
        </div>
        <span className="text-xs font-sans text-[#6F6F6F]">
          {incidents.filter((i) => i.status !== "resolved").length} Active Anomalies Detected
        </span>
      </div>

      <div className="space-y-4">
        {incidents.filter((i) => i.status !== "resolved").length === 0 ? (
          <div className="p-8 text-center bg-[#0D0D0D] border border-white/5 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 py-12">
            <Check size={20} className="text-emerald-500/80" />
            <span className="text-xs font-sans text-[#A0A0A0]">0 Active Anomalies</span>
            <p className="text-[11px] text-[#6F6F6F] max-w-xs font-sans">All active container segments are running without diagnostic logs violations.</p>
          </div>
        ) : (
          incidents.filter((i) => i.status !== "resolved").map((incident) => {
            const isExpanded = expandedId === incident.id;
            return (
              <div 
                key={incident.id} 
                className={`bg-[#0D0D0D] border ${isExpanded ? 'border-purple-500/30' : 'border-white/5 hover:border-white/10'} rounded-2xl overflow-hidden transition-all duration-300`}
              >
                {/* Incident Main Row */}
                <div 
                   onClick={() => handleExpand(incident)}
                   className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 bg-[#131313] border border-white/5 rounded-xl mt-0.5">
                      <AlertTriangle size={15} className={incident.severity === "critical" ? "text-red-400" : "text-amber-400"} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono text-purple-400 font-medium">{incident.id}</span>
                        <span className="text-[10px] font-sans text-[#6F6F6F]">•</span>
                        <span className="text-[10px] font-mono text-[#6F6F6F]">{incident.node}</span>
                        <span className={`px-1.5 py-0.5 border rounded text-[10px] font-sans font-medium uppercase ${getSeverityStyles(incident.severity)}`}>
                          {incident.severity}
                        </span>
                      </div>
                      <h3 className="text-sm font-sans font-medium text-white">
                        {incident.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] font-sans text-[#6F6F6F] block">Detected</span>
                      <span className="text-xs font-sans text-white/90">Just now</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {incident.autoResolutionReady && (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 bg-purple-950/20 border border-purple-500/15 rounded-full text-[10px] font-sans font-medium text-purple-400">
                          <Sparkles size={10} /> Resolvable
                        </span>
                      )}
                      <ChevronDown size={14} className={`text-[#6F6F6F] transition-transform duration-300 ${isExpanded ? 'rotate-180 text-white' : ''}`} />
                    </div>
                  </div>
                </div>

                {/* Incident Expanded Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="border-t border-white/5 bg-[#090909]"
                    >
                      <div className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Left Column: Description */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-xs font-sans font-medium text-[#6F6F6F] mb-1.5">Incident Telemetry Context</h4>
                              <p className="text-xs text-[#A0A0A0] leading-relaxed font-sans">{incident.description}</p>
                            </div>
                            
                            <div className="p-4 bg-[#131313] border border-white/5 rounded-xl">
                              <span className="text-[10px] font-sans font-medium text-[#6F6F6F] block mb-1.5">Mitigation Proposal</span>
                              <p className="text-xs font-sans text-white/90 leading-relaxed">{incident.suggestedAction}</p>
                            </div>
                          </div>

                          {/* Right Column: AI Playbook Dashboard */}
                          <div className="space-y-4">
                            {incident.autoResolutionReady ? (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <Sparkles size={13} className="text-purple-400 animate-pulse" />
                                    <span className="text-xs font-sans font-medium text-[#A0A0A0]">AI-Drafted Healing Script</span>
                                  </div>
                                  <span className="text-xs font-sans text-purple-400">Gemini Engine</span>
                                </div>

                                {isLoadingPlaybook ? (
                                  <div className="p-8 bg-[#0D0D0D] border border-white/5 border-dashed rounded-xl flex flex-col items-center justify-center gap-3">
                                    <RefreshCcw size={15} className="text-purple-400 animate-spin" />
                                    <span className="text-xs font-sans text-[#6F6F6F]">Querying Gemini Operations Playbook...</span>
                                  </div>
                                ) : (
                                  playbook && (
                                    <div className="space-y-4">
                                      {/* Playbook Shell Block */}
                                      <div className="p-4 bg-black border border-white/5 rounded-xl max-h-[180px] overflow-y-auto text-xs font-mono text-white/95 leading-relaxed whitespace-pre-wrap">
                                        {playbook}
                                      </div>

                                      {/* Trigger executable button */}
                                      <button
                                        onClick={() => handleExecuteMitigation(incident)}
                                        disabled={isExecuting}
                                        className="w-full py-2.5 bg-purple-950/20 hover:bg-purple-900/30 border border-purple-500/30 text-purple-300 hover:text-white rounded-xl text-xs font-sans font-medium flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-40"
                                      >
                                        <Play size={12} fill="currentColor" /> {isExecuting ? "Executing AI Healing Routine..." : "Execute Mitigation Protocol"}
                                      </button>
                                    </div>
                                  )
                                )}

                                {/* Live Terminal execution logs console */}
                                {executionLogs.length > 0 && (
                                  <div className="p-4 bg-black border border-white/5 rounded-xl space-y-1.5 font-mono text-[10px] leading-relaxed">
                                    <div className="flex items-center gap-2 border-b border-white/5 pb-1.5 mb-1.5 text-[#6F6F6F]">
                                      <Terminal size={11} />
                                      <span>Playbook Container Console</span>
                                    </div>
                                    {executionLogs.map((log, index) => (
                                      <div 
                                        key={index} 
                                        className={
                                          log.includes("[SUCCESS]") ? "text-emerald-400" :
                                          log.includes("[AUTONOMOUS]") ? "text-purple-400" :
                                          log.includes("[SYSTEM]") ? "text-[#6F6F6F]" : "text-white"
                                        }
                                      >
                                        {log}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="p-6 bg-[#0D0D0D] border border-white/5 border-dashed rounded-xl text-center flex flex-col items-center justify-center gap-1.5">
                                <span className="text-xs font-sans font-medium text-[#A0A0A0]">Manual Intervention Required</span>
                                <p className="text-[11px] text-[#6F6F6F] max-w-xs font-sans leading-relaxed">Autonomous mitigation is disabled for network segmentation issues. Inspect ingress policies manually.</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
