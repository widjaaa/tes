import { apiFetch } from './api';

export const activitiesService = {
  async getSummary() {
    return apiFetch('/activities/summary', {
      method: 'GET',
    });
  },
};
