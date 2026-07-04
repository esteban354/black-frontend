import { api } from "./api";

/* GET /api/v1/metrics no está implementado en el backend actualmente.
   Solo existe POST /api/v1/metrics (ingestión). Esta función queda como
   placeholder para cuando se implemente el endpoint de consulta. */
export const metricsService = {
  getAll: async (): Promise<never> => {
    throw new Error(
      "GET /api/v1/metrics no disponible - solo existe endpoint de ingesta (POST)",
    );
  },
};
