export interface ServerNode {
  id: string;
  name: string;
  type: string;
  status: "active" | "warning" | "error";
  region: string;
  load: string;
  health: number;
  ip: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  node: string;
  status: "pending_approval" | "mitigating" | "mitigated" | "resolved";
  detectedAt: string;
  description: string;
  autoResolutionReady: boolean;
  suggestedAction: string;
}

export interface AutonomousDecision {
  id: string;
  action: string;
  trigger: string;
  timestamp: string;
  status: "executed" | "pending" | "failed";
}

export interface AIRecommendation {
  id: string;
  title: string;
  impact: string;
  category: string;
  urgency: "low" | "medium" | "high" | "critical";
  approved: boolean;
  aiConfidence: string;
  details: string;
}

export interface InfraState {
  healthScore: number;
  activeNodes: ServerNode[];
  incidents: Incident[];
  autonomousDecisions: AutonomousDecision[];
  recommendations: AIRecommendation[];
}
