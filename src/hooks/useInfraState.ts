import { useState, useEffect, useRef } from "react";
import { InfraState, Incident } from "../types";
import { incidentsService, IncidentDto } from "../services/incidentsService";

function mapIncident(dto: IncidentDto): Incident {
  const statusMap: Record<string, Incident["status"]> = {
    OPEN: "pending_approval",
    INVESTIGATING: "mitigating",
    RESOLVED: "resolved",
  };
  return {
    id: `INC-${dto.id}`,
    title: dto.alertType,
    severity: dto.severity.toLowerCase() as Incident["severity"],
    node: dto.serviceId,
    status: statusMap[dto.status] || "pending_approval",
    detectedAt: dto.openedAt,
    description: dto.message || "No description available",
    autoResolutionReady: dto.mode === "AUTONOMOUS",
    suggestedAction: dto.message || "Manual intervention required",
  };
}

export function useInfraState() {
  const [state, setState] = useState<InfraState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [resetting, setResetting] = useState(false);
  const mountedRef = useRef(true);

  const fetchState = async () => {
    try {
      const incidentDtos = await incidentsService.getAll();
      if (!mountedRef.current) return;
      setState({
        healthScore: 0,
        activeNodes: [],
        incidents: incidentDtos.map(mapIncident),
        autonomousDecisions: [],
        recommendations: [],
      });
      setError(null);
    } catch (err) {
      if (!mountedRef.current) return;
      setError(err instanceof Error ? err.message : "Failed to fetch infrastructure state");
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    fetchState();

    const interval = setInterval(fetchState, 15000);
    return () => {
      mountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toISOString().replace("T", " ").substring(0, 19) + " UTC");
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  const handleApproveRecommendation = async (id: string) => {
    console.log("TODO: Approve recommendation", id);
  };

  const handleResolveIncident = async (id: string) => {
    const numericId = parseInt(id.replace("INC-", ""), 10);
    if (isNaN(numericId)) return;
    await incidentsService.resolve(numericId);
    await fetchState();
  };

  const handleResetSimulation = async () => {
    setResetting(true);
    setState({
      healthScore: 0,
      activeNodes: [],
      incidents: [],
      autonomousDecisions: [],
      recommendations: [],
    });
    await fetchState();
    setResetting(false);
  };

  return {
    state,
    loading,
    error,
    currentTime,
    resetting,
    fetchState,
    handleApproveRecommendation,
    handleResolveIncident,
    handleResetSimulation,
  };
}
