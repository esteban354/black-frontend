import { useState } from "react";
import { Server, Activity, Sparkles, X } from "lucide-react";
import { ServerNode } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface NodeGridProps {
  nodes: ServerNode[];
}

export default function NodeGrid({ nodes }: NodeGridProps) {
  const [selectedNode, setSelectedNode] = useState<ServerNode | null>(null);
  const [diagnostics, setDiagnostics] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNodeDiagnostics = async (node: ServerNode) => {
    setSelectedNode(node);
    setIsLoading(true);
    setDiagnostics(null);

    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: fetch(`${import.meta.env.VITE_API_BASE_URL}/api/analyze`, { method: "POST", body: JSON.stringify({ node }) })
    setDiagnostics("### INFO\nBackend connection not configured yet. The real BLACK Core API will provide diagnostics for this node.");
    setIsLoading(false);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
      case "warning":
        return "bg-amber-500/10 border-amber-500/20 text-amber-400";
      case "error":
        return "bg-red-500/10 border-red-500/20 text-red-400";
      default:
        return "bg-[#181818] border-white/5 text-[#A0A0A0]";
    }
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "database":
        return <Activity size={15} className="text-[#A0A0A0]" />;
      default:
        return <Server size={15} className="text-[#A0A0A0]" />;
    }
  };

  return (
    <div className="space-y-6" id="node-grid-container">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Server size={14} className="text-[#A0A0A0]" />
          <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Infrastructure Status</h2>
        </div>
        <span className="text-xs font-sans text-[#6F6F6F]">Select a node to inspect system telemetry</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {nodes.map((node) => (
          <div
            key={node.id}
            onClick={() => fetchNodeDiagnostics(node)}
            className={`p-5 bg-[#0D0D0D] border ${selectedNode?.id === node.id ? 'border-purple-500/40 bg-[#111111]' : 'border-white/5 hover:border-white/10'} rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between h-[160px] group`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#131313] border border-white/5 rounded-xl group-hover:border-white/10 transition-colors">
                  {getNodeIcon(node.type)}
                </div>
                <div>
                  <span className="text-xs font-mono text-[#A0A0A0] font-medium block">{node.name}</span>
                  <span className="text-[10px] font-sans text-[#6F6F6F] font-medium uppercase tracking-wide">{node.region}</span>
                </div>
              </div>
              <span className={`px-1.5 py-0.5 border rounded text-[10px] font-sans font-medium uppercase ${getStatusBadgeColor(node.status)}`}>
                {node.status}
              </span>
            </div>

            <div className="space-y-1 mt-4">
              <div className="flex items-center justify-between text-[11px] font-sans text-[#6F6F6F]">
                <span>Active load</span>
                <span className="text-white font-mono text-xs">{node.load}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-sans text-[#6F6F6F]">
                <span>Integrity</span>
                <span className="text-white font-mono text-xs">{node.health}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-sans text-[#6F6F6F] border-t border-white/5 pt-2 mt-2">
              <span className="font-sans">IP: <span className="font-mono text-xs text-white/80">{node.ip}</span></span>
              <span className="text-purple-400 font-sans font-medium text-xs group-hover:translate-x-1 transition-transform">Analyze →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-out Diagnostic Analytics Drawer */}
      <AnimatePresence>
        {selectedNode && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNode(null)}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
            />
            <div className="fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-[#080808] border-l border-white/5 shadow-2xl flex flex-col">
            {/* Drawer Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-[#0C0C0C]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#131313] border border-white/5 rounded-xl">
                  {getNodeIcon(selectedNode.type)}
                </div>
                <div>
                  <h3 className="text-sm font-sans font-medium text-white">{selectedNode.name}</h3>
                  <span className="text-xs font-sans text-[#6F6F6F] font-medium uppercase tracking-wide">{selectedNode.region} — <span className="font-mono text-xs tracking-normal lowercase">{selectedNode.ip}</span></span>
                </div>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1.5 hover:bg-[#131313] border border-transparent hover:border-white/5 rounded-xl text-[#6F6F6F] hover:text-white transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Telemetry specs */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-[#0D0D0D] border border-white/5 rounded-xl text-center">
                <div>
                  <span className="text-[10px] font-sans text-[#6F6F6F] font-medium uppercase tracking-wider block mb-0.5">Status</span>
                  <span className="text-xs font-sans font-semibold text-white uppercase">{selectedNode.status}</span>
                </div>
                <div>
                  <span className="text-[10px] font-sans text-[#6F6F6F] font-medium uppercase tracking-wider block mb-0.5">Load Factor</span>
                  <span className="text-xs font-sans font-semibold text-white">{selectedNode.load}</span>
                </div>
                <div>
                  <span className="text-[10px] font-sans text-[#6F6F6F] font-medium uppercase tracking-wider block mb-0.5">Integrity</span>
                  <span className="text-xs font-sans font-semibold text-white">{selectedNode.health}%</span>
                </div>
              </div>

              {/* Core AI Diagnostics Logs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={13} className="text-purple-400 animate-pulse" />
                    <span className="text-xs font-sans font-medium text-[#A0A0A0]">Deep Diagnostics Telemetry</span>
                  </div>
                    <span className="text-xs font-sans text-[#6F6F6F]">Model v2.5 Intelligence</span>
                </div>

                {isLoading ? (
                  <div className="p-8 bg-[#0D0D0D] border border-white/5 rounded-xl flex flex-col items-center justify-center gap-3 py-16">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-xs font-sans text-[#6F6F6F]">Reconstructing kernel heap segments...</span>
                  </div>
                ) : (
                  diagnostics && (
                    <div className="p-5 bg-[#030303] border border-white/5 rounded-2xl text-xs font-mono leading-relaxed text-white/90 whitespace-pre-wrap overflow-x-auto">
                      {diagnostics}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-6 border-t border-white/5 bg-[#0C0C0C] flex items-center justify-between text-xs font-sans text-[#6F6F6F]">
              <span>Ledger Sequence: Sec-0491-01</span>
              <span>Operator console online</span>
            </div>
          </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
