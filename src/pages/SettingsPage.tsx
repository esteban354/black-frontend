import { useState } from "react";
import { Settings, Sliders, Bell, User } from "lucide-react";

export default function SettingsPage() {
  const [cpuThreshold, setCpuThreshold] = useState(90);
  const [memoryThreshold, setMemoryThreshold] = useState(85);
  const [latencyThreshold, setLatencyThreshold] = useState(200);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [slackNotifications, setSlackNotifications] = useState(true);
  const [pagerdutyNotifications, setPagerdutyNotifications] = useState(false);
  const [displayName, setDisplayName] = useState("Operator");
  const [timezone, setTimezone] = useState("UTC");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    console.log("Settings saved:", { cpuThreshold, memoryThreshold, latencyThreshold, emailNotifications, slackNotifications, pagerdutyNotifications, displayName, timezone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const rangeInputClass = "w-full h-1 rounded-full appearance-none bg-[#131313] cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-400";

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Settings size={14} className="text-[#A0A0A0]" />
        <h2 className="text-xs font-sans font-medium text-[#A0A0A0]">Settings</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Sliders size={13} className="text-purple-400" />
              <span className="text-xs font-sans font-medium text-[#A0A0A0]">Alert Thresholds</span>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-sans text-[#A0A0A0]">CPU Usage Threshold</span>
                  <span className="text-xs font-mono text-white">{cpuThreshold}%</span>
                </div>
                <input type="range" min={50} max={100} value={cpuThreshold} onChange={(e) => setCpuThreshold(Number(e.target.value))} className={rangeInputClass} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-sans text-[#A0A0A0]">Memory Usage Threshold</span>
                  <span className="text-xs font-mono text-white">{memoryThreshold}%</span>
                </div>
                <input type="range" min={50} max={100} value={memoryThreshold} onChange={(e) => setMemoryThreshold(Number(e.target.value))} className={rangeInputClass} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-sans text-[#A0A0A0]">Latency Threshold (P99)</span>
                  <span className="text-xs font-mono text-white">{latencyThreshold}ms</span>
                </div>
                <input type="range" min={50} max={1000} step={10} value={latencyThreshold} onChange={(e) => setLatencyThreshold(Number(e.target.value))} className={rangeInputClass} />
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Bell size={13} className="text-purple-400" />
              <span className="text-xs font-sans font-medium text-[#A0A0A0]">Notifications</span>
            </div>

            {[
              { label: "Email", key: "email", value: emailNotifications, setter: setEmailNotifications },
              { label: "Slack", key: "slack", value: slackNotifications, setter: setSlackNotifications },
              { label: "PagerDuty", key: "pagerduty", value: pagerdutyNotifications, setter: setPagerdutyNotifications },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between">
                <span className="text-xs font-sans text-[#A0A0A0]">{n.label}</span>
                <button
                  onClick={() => n.setter(!n.value)}
                  className={`w-9 h-5 rounded-full transition-colors relative ${n.value ? "bg-purple-500/40" : "bg-[#131313]"}`}
                >
                  <span className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${n.value ? "bg-purple-400 left-[18px]" : "bg-[#6F6F6F] left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <User size={13} className="text-purple-400" />
              <span className="text-xs font-sans font-medium text-[#A0A0A0]">Preferences</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-sans text-[#6F6F6F] block mb-1.5">Display Name</span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#131313] border border-white/5 rounded-xl text-xs font-sans text-white focus:outline-none focus:border-white/10"
                />
              </div>
              <div>
                <span className="text-xs font-sans text-[#6F6F6F] block mb-1.5">Timezone</span>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3 py-2 bg-[#131313] border border-white/5 rounded-xl text-xs font-sans text-white focus:outline-none focus:border-white/10"
                >
                  <option value="UTC">UTC</option>
                  <option value="US/Eastern">US/Eastern</option>
                  <option value="US/Pacific">US/Pacific</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="Asia/Tokyo">Asia/Tokyo</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 bg-[#131313] hover:bg-[#181818] border border-white/5 hover:border-white/10 rounded-xl text-xs font-sans font-medium text-white transition-all"
          >
            {saved ? "Settings saved" : "Save settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
