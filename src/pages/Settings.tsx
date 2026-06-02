import { useState } from "react";
import { Shield, Bell, Bot, Sliders, Key, Users, Save } from "lucide-react";

const sections = [
  { id: "general", label: "General", icon: Sliders },
  { id: "alerts", label: "Alerts & Notifications", icon: Bell },
  { id: "agents", label: "AI Agents", icon: Bot },
  { id: "access", label: "Access & Security", icon: Shield },
  { id: "api", label: "API Keys", icon: Key },
  { id: "team", label: "Team", icon: Users },
];

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className="relative w-10 h-5 rounded-full transition-colors flex-shrink-0"
      style={{ background: on ? "#3B82F6" : "#334155" }}
    >
      <div
        className="absolute top-0.5 w-4 h-4 rounded-full transition-transform"
        style={{ background: "white", transform: on ? "translateX(22px)" : "translateX(2px)" }}
      />
    </button>
  );
}

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b" style={{ borderColor: "#334155" }}>
      <div>
        <div className="text-sm" style={{ color: "#F8FAFC" }}>{label}</div>
        {desc && <div className="text-xs mt-0.5" style={{ color: "#475569" }}>{desc}</div>}
      </div>
      {children}
    </div>
  );
}

export function Settings() {
  const [activeSection, setActiveSection] = useState("general");

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold" style={{ color: "#F8FAFC" }}>Settings</h1>

      <div className="flex gap-6">
        {/* Sidebar nav */}
        <div className="w-48 flex-shrink-0 space-y-0.5">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-left transition-all"
                style={
                  activeSection === s.id
                    ? { background: "rgba(59,130,246,0.15)", color: "#3B82F6" }
                    : { color: "#94A3B8" }
                }
              >
                <Icon className="w-4 h-4" />
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 rounded-xl border p-6" style={{ background: "#1E293B", borderColor: "#334155" }}>
          {activeSection === "general" && (
            <div>
              <h2 className="text-base font-semibold mb-4" style={{ color: "#F8FAFC" }}>General Settings</h2>
              <div className="space-y-0">
                <SettingRow label="Organization Name" desc="Display name for your organization">
                  <input
                    defaultValue="Eluxar Corp"
                    className="text-sm px-3 py-1.5 rounded-lg border w-48 focus:outline-none"
                    style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}
                  />
                </SettingRow>
                <SettingRow label="Default Timezone" desc="Used for all timestamps and reports">
                  <select className="text-sm px-3 py-1.5 rounded-lg border focus:outline-none" style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}>
                    <option>America/New_York (UTC-5)</option>
                    <option>America/Los_Angeles (UTC-8)</option>
                    <option>UTC</option>
                    <option>Europe/London (UTC+0)</option>
                  </select>
                </SettingRow>
                <SettingRow label="Data Retention" desc="How long to keep incident data">
                  <select className="text-sm px-3 py-1.5 rounded-lg border focus:outline-none" style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}>
                    <option>90 days</option>
                    <option>180 days</option>
                    <option>1 year</option>
                    <option>Unlimited</option>
                  </select>
                </SettingRow>
                <SettingRow label="Auto-refresh Dashboard" desc="Refresh dashboard data automatically">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Show Resolved Incidents" desc="Display resolved incidents in lists">
                  <Toggle defaultChecked />
                </SettingRow>
              </div>
            </div>
          )}

          {activeSection === "alerts" && (
            <div>
              <h2 className="text-base font-semibold mb-4" style={{ color: "#F8FAFC" }}>Alerts & Notifications</h2>
              <div className="space-y-0">
                <SettingRow label="Email Alerts" desc="Send email on critical incidents">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Slack Integration" desc="Post alerts to #incidents channel">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="PagerDuty Escalation" desc="Auto-escalate P1 incidents">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="SMS Alerts" desc="SMS for critical incidents (after 5min)">
                  <Toggle />
                </SettingRow>
                <SettingRow label="Alert Threshold — Critical" desc="Consumer lag, error rate, etc.">
                  <input
                    defaultValue="95"
                    type="number"
                    className="text-sm px-3 py-1.5 rounded-lg border w-24 focus:outline-none"
                    style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}
                  />
                </SettingRow>
                <SettingRow label="Quiet Hours" desc="Suppress non-critical alerts">
                  <Toggle />
                </SettingRow>
              </div>
            </div>
          )}

          {activeSection === "agents" && (
            <div>
              <h2 className="text-base font-semibold mb-4" style={{ color: "#F8FAFC" }}>AI Agent Configuration</h2>
              <div className="space-y-0">
                <SettingRow label="Auto-execution Mode" desc="Allow agents to execute without approval">
                  <Toggle />
                </SettingRow>
                <SettingRow label="Confidence Threshold" desc="Minimum confidence to auto-execute">
                  <input
                    defaultValue="95"
                    type="number"
                    className="text-sm px-3 py-1.5 rounded-lg border w-24 focus:outline-none"
                    style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}
                  />
                </SettingRow>
                <SettingRow label="Approval Timeout" desc="Auto-reject if not approved within">
                  <select className="text-sm px-3 py-1.5 rounded-lg border focus:outline-none" style={{ background: "#0F172A", borderColor: "#334155", color: "#F8FAFC" }}>
                    <option>5 minutes</option>
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>Never</option>
                  </select>
                </SettingRow>
                <SettingRow label="Diagnosticador Agent" desc="Enable root cause analysis agent">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Redactor Agent" desc="Auto-generate postmortem reports">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Learning Mode" desc="Agents learn from human corrections">
                  <Toggle defaultChecked />
                </SettingRow>
              </div>
            </div>
          )}

          {(activeSection === "access" || activeSection === "api" || activeSection === "team") && (
            <div>
              <h2 className="text-base font-semibold mb-4" style={{ color: "#F8FAFC" }}>
                {sections.find((s) => s.id === activeSection)?.label}
              </h2>
              <div className="text-center py-12" style={{ color: "#475569" }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: "#0F172A" }}>
                  {(() => {
                    const Icon = sections.find((s) => s.id === activeSection)!.icon;
                    return <Icon className="w-6 h-6" style={{ color: "#334155" }} />;
                  })()}
                </div>
                <div className="text-sm">Configure {sections.find((s) => s.id === activeSection)?.label} settings</div>
                <div className="text-xs mt-1" style={{ color: "#334155" }}>Available in Enterprise plan</div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: "#3B82F6", color: "white" }}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
