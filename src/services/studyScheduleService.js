import { apiFetch } from './api';

export const studyScheduleService = {
  async getSchedule() {
    return apiFetch('/studyschedule', { method: 'GET' });
  },
};
