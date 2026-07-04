import { useState, useEffect, useRef } from "react";
import { InfraState } from "../types";

export function useInfraState() {
  const [state, setState] = useState<InfraState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [resetting, setResetting] = useState(false);
  const mountedRef = useRef(true);

  const fetchState = async () => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Por ahora se deja un estado vacío para evitar que la app crashee.
    // Ejemplo: const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/infra`);
    if (!mountedRef.current) return;
    setState({
      healthScore: 0,
      activeNodes: [],
      incidents: [],
      autonomousDecisions: [],
      recommendations: [],
    });
    setError(null);
    if (mountedRef.current) setLoading(false);
  };

  useEffect(() => {
    mountedRef.current = true;
    fetchState();

    const interval = setInterval(fetchState, 30000);
    return () => {
      mountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  // Update clock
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
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/approve-recommendation
    console.log("TODO: Approve recommendation", id);
  };

  const handleResolveIncident = async (id: string) => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/resolve-incident
    console.log("TODO: Resolve incident", id);
  };

  const handleResetSimulation = async () => {
    // TODO: Conectar con el backend real (api-gateway en :8080)
    // Ejemplo: POST ${import.meta.env.VITE_API_BASE_URL}/api/infra/reset
    setResetting(true);
    setState({
      healthScore: 0,
      activeNodes: [],
      incidents: [],
      autonomousDecisions: [],
      recommendations: [],
    });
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
