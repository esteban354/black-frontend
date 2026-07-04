import { useState, useEffect, useRef } from "react";
import { Terminal, Search, Sparkles, Command } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
// TODO: showToast se reconectará cuando el backend real esté disponible

interface CommandPaletteProps {
  onRefresh: () => void;
}

export default function CommandPalette({ onRefresh }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [source, setSource] = useState<"gemini" | "simulation" | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResult(null);
      setSource(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSubmitting(true);
    setResult(null);
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: fetch(`${import.meta.env.VITE_API_BASE_URL}/api/analyze`, { method: "POST", body: JSON.stringify({ query }) })
    setResult("### INFO\nBackend connection not configured yet. The real BLACK Core API will handle this query.");
    setSource(null);
    setIsSubmitting(false);
  };

  const selectPreset = (preset: string) => {
    setQuery(preset);
    inputRef.current?.focus();
  };

  const presets = [
    { cmd: "/rebalance core-cluster", label: "Rebalance Thread Pool" },
    { cmd: "/autoscale h100-cluster-02", label: "Scale GPU Pool" },
    { cmd: "/isolate subnet-internal-dev", label: "Isolate Subnet Segment" },
    { cmd: "How is the health score of our vector indexes?", label: "Query Index Status" }
  ];

  return (
    <>
      {/* Search trigger button in the main layout */}
      <div 
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-between w-full max-w-lg px-4 py-3 bg-[#0D0D0D] border border-white/5 hover:border-white/10 rounded-xl cursor-pointer transition-all duration-300 group"
        id="command-bar-trigger"
      >
        <div className="flex items-center gap-3">
          <Command size={15} className="text-[#6F6F6F] group-hover:text-white transition-colors" />
          <span className="text-xs text-[#6F6F6F] font-sans group-hover:text-[#A0A0A0] transition-colors">
            Ask BLACK Core or run commands...
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#131313] border border-white/5 rounded text-[10px] text-[#6F6F6F] font-mono select-none">
          <span>⌘</span><span>K</span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-[#0D0D0D] border border-white/5 rounded-2xl shadow-2xl overflow-hidden z-10"
              id="command-palette-modal"
            >
              <form onSubmit={handleSubmit} className="flex items-center border-b border-white/5 px-4">
                <Search size={18} className="text-[#6F6F6F]" />
                <input 
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a systems query or run an autonomous command (e.g. /rebalance)..."
                  className="w-full px-3 py-4 bg-transparent text-white font-sans text-sm focus:outline-none placeholder-[#6F6F6F]"
                />
                <button 
                  type="submit"
                  disabled={isSubmitting || !query.trim()}
                  className="px-3 py-1 bg-[#131313] hover:bg-[#181818] border border-white/5 rounded-lg text-[10px] text-white/80 font-mono disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isSubmitting ? "Executing" : "Enter"}
                </button>
              </form>

              <div className="p-4 max-h-[60vh] overflow-y-auto space-y-4">
                {/* Preset Commands */}
                {!result && !isSubmitting && (
                  <div>
                    <h3 className="text-xs font-sans font-medium tracking-tight text-[#A0A0A0] mb-2.5">Preset Actions & Core Diagnostics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {presets.map((preset, index) => (
                        <div 
                          key={index}
                          onClick={() => selectPreset(preset.cmd)}
                          className="flex items-center justify-between p-3 bg-[#131313] hover:bg-[#181818] border border-white/5 rounded-xl cursor-pointer group transition-all duration-200"
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-sans text-[#6F6F6F] group-hover:text-[#A0A0A0] transition-colors">{preset.label}</span>
                            <span className="text-xs text-white/85 font-mono truncate max-w-[220px]">{preset.cmd}</span>
                          </div>
                          <Terminal size={12} className="text-[#6F6F6F] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Loading state */}
                {isSubmitting && (
                  <div className="py-12 flex flex-col items-center justify-center gap-4">
                    <div className="flex items-center gap-1">
                      <motion.div 
                        animate={{ scale: [0.8, 1.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        className="w-2 h-2 rounded-full bg-purple-400"
                      />
                      <motion.div 
                        animate={{ scale: [0.8, 1.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.2 }}
                        className="w-2 h-2 rounded-full bg-purple-400"
                      />
                      <motion.div 
                        animate={{ scale: [0.8, 1.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.4 }}
                        className="w-2 h-2 rounded-full bg-purple-400"
                      />
                    </div>
                    <span className="text-xs font-mono text-[#6F6F6F]">Querying BLACK Core Intelligence...</span>
                  </div>
                )}

                {/* Results Screen */}
                {result && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles size={13} className="text-purple-400" />
                        <span className="text-xs font-sans font-medium text-[#A0A0A0]">Black Core Response</span>
                        {source === "gemini" && (
                          <span className="px-1.5 py-0.5 bg-purple-950/30 border border-purple-500/10 rounded text-[9px] font-mono text-purple-400">Live Gemini</span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-[#6F6F6F]">UTC Operational</span>
                    </div>

                    <div className="text-xs leading-relaxed text-white/90 font-mono space-y-4 max-w-none bg-[#030303] border border-white/5 rounded-xl p-4 overflow-x-auto whitespace-pre-wrap">
                      {result}
                    </div>

                    <div className="flex justify-end pt-2">
                      <button 
                        type="button"
                        onClick={() => { setResult(null); setQuery(""); }}
                        className="text-[10px] font-mono text-[#6F6F6F] hover:text-white underline decoration-dotted transition-colors"
                      >
                        Clear terminal buffer
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Console status footer */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A0A0A] border-t border-white/5 text-[10px] font-sans text-[#6F6F6F]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Core Intelligence Active</span>
                </div>
                <span>ESC to Close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
