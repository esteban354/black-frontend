import { useOutletContext } from "react-router-dom";
import type { InfraContext } from "../components/layout/AppLayout";
import IncidentsPanel from "../components/features/IncidentsPanel";

export default function IncidentsPage() {
  const { state, handleResolveIncident } = useOutletContext<InfraContext>();

  return (
    <IncidentsPanel
      incidents={state.incidents}
      onResolveIncident={handleResolveIncident}
    />
  );
}
