import { apiFetch } from './api';

export const classesService = {
  async getRecent() {
    return apiFetch('/classes/recent', {
      method: 'GET',
    });
  },

  async getAll() {
    return apiFetch('/classes', {
      method: 'GET',
    });
  },
};
