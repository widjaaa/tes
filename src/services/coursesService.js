import { apiFetch } from './api';

export const coursesService = {
  async getSummary() {
    return apiFetch('/courses/summary', { method: 'GET' });
  },
};
