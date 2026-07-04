import { api } from "./api";

export interface IncidentDto {
  id: number;
  alertId: number;
  serviceId: string;
  alertType: string;
  severity: string;
  status: "OPEN" | "INVESTIGATING" | "RESOLVED";
  mode: "ASSISTED" | "AUTONOMOUS";
  openedAt: string;
  resolvedAt: string | null;
  message: string | null;
}

export const incidentsService = {
  getAll: () => api.get<IncidentDto[]>("/api/v1/incidents"),
  getByService: (serviceId: string) =>
    api.get<IncidentDto[]>(`/api/v1/incidents/service/${serviceId}`),
  getByStatus: (status: string) =>
    api.get<IncidentDto[]>(`/api/v1/incidents/status/${status}`),
  resolve: (id: number) => api.put<void>(`/api/v1/incidents/${id}/resolve`),
  update: (id: number, body: { status?: string; mode?: string }) =>
    api.put<void>(`/api/v1/incidents/${id}`, body),
};
