import { api } from "./api";

export interface AlertDto {
  id: number;
  serviceId: string;
  type: string;
  thresholdValue: number;
  actualValue: number;
  severity: string;
  triggeredAt: string;
}

export const alertsService = {
  getAll: (params?: { serviceId?: string; severity?: string }) => {
    const query = new URLSearchParams();
    if (params?.serviceId) query.set("serviceId", params.serviceId);
    if (params?.severity) query.set("severity", params.severity);
    const qs = query.toString();
    return api.get<AlertDto[]>(`/api/v1/alerts${qs ? `?${qs}` : ""}`);
  },
  getById: (id: number) => api.get<AlertDto>(`/api/v1/alerts/${id}`),
};
