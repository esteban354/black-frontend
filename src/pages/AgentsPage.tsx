import { useState } from "react";
import { Bot, Check, X, Clock, Activity } from "lucide-react";

interface AgentAction {
  id: string;
  action: string;
  timestamp: string;
  result: string;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  status: "active" | "inactive";
  model: string;
  lastExecution: string;
  summary: string;
  actions: AgentAction[];
}

const mockAgents: Agent[] = [
  {
    id: "agent-diag",
    name: "Diagnosticador",
    role: "Anomaly Detection & Root Cause Analysis",
    status: "active",
    model: "Gemini 2.5 Flash",
    lastExecution: "2026-07-04T10:30:00Z",
    summary: "Scanned 47 nodes. Found 2 anomalies: elevated GC pressure on core-compute-cluster, TLS handshake drift on edge-router-01.",
    actions: [
      { id: "ACT-892", action: "Analyzed core-compute-cluster heap dumps", timestamp: "10:28:00", result: "Identified thread leak in executor pool #4" },
      { id: "ACT-891", action: "Scanned edge-router-01 TLS logs", timestamp: "10:25:00", result: "Detected 12ms asymmetric handshake drift" },
      { id: "ACT-890", action: "Performed routine health check", timestamp: "10:00:00", result: "All nodes nominal" },
    ],
  },
  {
    id: "agent-plan",
    name: "Planificador",
    role: "Autonomous Mitigation Planning",
    status: "active",
    model: "Gemini 2.5 Flash",
    lastExecution: "2026-07-04T10:28:00Z",
    summary: "Generated 3 mitigation plans. Priority: container rollover for agent-executor-v4-west, rate-limit adjustment for edge-router-01.",
    actions: [
      { id: "ACT-895", action: "Drafted rollover plan for agent-executor-v4-west", timestamp: "10:28:00", result: "Zero-downtime swap with 3-step verification" },
      { id: "ACT-894", action: "Proposed rate-limit adjustment", timestamp: "10:26:00", result: "Increase connection limit from 10k to 15k" },
      { id: "ACT-893", action: "Scheduled SSL rotation window", timestamp: "10:20:00", result: "Window set for 02:00 UTC" },
    ],
  },
  {
    id: "agent-red",
    name: "Redactor",
    role: "Post-Mortem & Incident Reporting",
    status: "inactive",
    model: "Gemini 2.5 Flash",
    lastExecution: "2026-07-04T09:15:00Z",
    summary: "Completed post-mortem for INC-8842. Report archived and compliance checklist generated.",
    actions: [
      { id: "ACT-888", action: "Wrote post-mortem for INC-8842", timestamp: "09:15:00", result: "Report published to compliance ledger" },
      { id: "ACT-887", action: "Generated runbook for memory leak mitigation", timestamp: "09:00:00", result: "Runbook added to knowledge base" },
    ],
  },
];

export default function AgentsPage() {
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Bot size={14} className="text-[#A0A0A0]" />
        <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">AI Agents</h2>
        <span className="text-xs font-sans text-[#6F6F6F]">3 agents deployed</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockAgents.map((agent) => (
          <div
            key={agent.id}
            className="bg-[#0D0D0D] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl border ${agent.status === "active" ? "bg-emerald-500/10 border-emerald-500/20" : "bg-zinc-800/50 border-zinc-700/20"}`}>
                    <Bot size={16} className={agent.status === "active" ? "text-emerald-400" : "text-[#6F6F6F]"} />
                  </div>
                  <div>
                    <h3 className="text-sm font-sans font-medium text-white">{agent.name}</h3>
                    <span className="text-[10px] font-sans text-[#6F6F6F]">{agent.role}</span>
                  </div>
                </div>
                <span className={`flex items-center gap-1 px-2 py-0.5 border rounded-full text-[10px] font-sans font-medium ${
                  agent.status === "active"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-zinc-800/50 border-zinc-700/20 text-[#6F6F6F]"
                }`}>
                  {agent.status === "active" ? <Check size={9} /> : <X size={9} />}
                  {agent.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="flex items-center gap-3 text-[10px] font-sans text-[#6F6F6F]">
                <span className="flex items-center gap-1"><Activity size={10} /> {agent.model}</span>
                <span className="flex items-center gap-1"><Clock size={10} /> {agent.lastExecution.replace("T", " ").substring(0, 16)}</span>
              </div>

              <p className="text-xs text-[#A0A0A0] font-sans leading-relaxed">{agent.summary}</p>

              <button
                onClick={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
                className="w-full py-2 bg-[#131313] hover:bg-[#181818] border border-white/5 rounded-xl text-xs font-sans font-medium text-[#A0A0A0] hover:text-white transition-all"
              >
                {expandedAgent === agent.id ? "Hide recent actions" : "View recent actions"}
              </button>

              {expandedAgent === agent.id && (
                <div className="space-y-2 border-t border-white/5 pt-4">
                  {agent.actions.map((act) => (
                    <div key={act.id} className="p-3 bg-[#131313] border border-white/5 rounded-xl">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#6F6F6F] mb-1">
                        <span className="text-purple-400">{act.id}</span>
                        <span>{act.timestamp}</span>
                      </div>
                      <p className="text-xs text-[#A0A0A0] font-sans">{act.action}</p>
                      <p className="text-[10px] text-emerald-400 font-sans mt-1">{act.result}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
