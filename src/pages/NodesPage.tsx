import { useOutletContext } from "react-router-dom";
import type { InfraContext } from "../components/layout/AppLayout";
import NodeGrid from "../components/features/NodeGrid";

export default function NodesPage() {
  const { state } = useOutletContext<InfraContext>();

  return (
    <NodeGrid nodes={state.activeNodes} />
  );
}
