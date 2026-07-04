import { api } from "./api";

export interface NotificationDto {
  id: number;
  incidentId: number;
  alertId: number;
  serviceId: string;
  severity: string;
  status: string;
  mode: string;
  message: string;
  createdAt: string;
}

export const notificationsService = {
  getAll: (params?: { serviceId?: string; severity?: string }) => {
    const query = new URLSearchParams();
    if (params?.serviceId) query.set("serviceId", params.serviceId);
    if (params?.severity) query.set("severity", params.severity);
    const qs = query.toString();
    return api.get<NotificationDto[]>(`/api/v1/notifications${qs ? `?${qs}` : ""}`);
  },
  getById: (id: number) => api.get<NotificationDto>(`/api/v1/notifications/${id}`),
};
