import { useOutletContext } from "react-router-dom";
import type { InfraContext } from "../components/layout/AppLayout";
import IntelligenceCenter from "../components/features/IntelligenceCenter";

export default function IntelligencePage() {
  const { state, handleApproveRecommendation } = useOutletContext<InfraContext>();

  return (
    <IntelligenceCenter
      healthScore={state.healthScore}
      activeNodes={state.activeNodes}
      recommendations={state.recommendations}
      autonomousDecisions={state.autonomousDecisions}
      onApproveRecommendation={handleApproveRecommendation}
    />
  );
}
