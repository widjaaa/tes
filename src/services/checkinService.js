import { apiFetch } from './api';

export const checkinService = {
  async getMonth(year, month) {
    return apiFetch(`/checkin/month?year=${year}&month=${month}`);
  },

  async checkToday() {
    return apiFetch('/checkin/today', { method: 'POST' });
  },
};
