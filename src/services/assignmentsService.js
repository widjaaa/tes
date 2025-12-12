import { apiFetch } from './api';

export const assignmentsService = {
  async getSummary() {
    return apiFetch('/assignments/summary', {
      method: 'GET',
    });
  },

  async getPerformance() {
    return apiFetch('/assignments/performance', {
      method: 'GET',
    });
  },

  async getList() {
    return apiFetch('/assignments/list', { method: 'GET' });
  },
};
