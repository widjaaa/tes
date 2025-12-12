import { apiFetch } from './api';

export const userService = {
  async register(payload) {
    return apiFetch('/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async login(payload) {
    return apiFetch('/authentications', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async refresh(refreshToken) {
    return apiFetch('/authentications', {
      method: 'PUT',
      body: JSON.stringify({ refreshToken }),
    });
  },

  async getProfile() {
    const res = await apiFetch('/users/me', {
      method: 'GET',
      auth: true,
    });

    return res.data.user;
  },

  async updateProfile(id, payload) {
    return apiFetch(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
      auth: true,
    });
  },
  
};
