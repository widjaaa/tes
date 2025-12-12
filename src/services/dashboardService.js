import { apiFetch } from "./api";

export const dashboardService = {
  async getOverview() {
    return apiFetch("/dashboard", {
      method: "GET",
      auth: true,
    });
  },
};
