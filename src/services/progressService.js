import { apiFetch } from './api';

export const progressService = {
  async getWeekly() {
    return apiFetch('/progress/weekly', {
      method: 'GET',
    });
  },
};
