import { apiFetch } from './api';

export const todosService = {
  async getAll() {
    return apiFetch('/todos', {
      method: 'GET',
    });
  },

  async create(title) {
    // ganti text → title
    return apiFetch('/todos', {
      method: 'POST',
      body: JSON.stringify({ title }),
    });
  },

  async toggle(id, completed, title) {
    // ganti done → completed
    return apiFetch(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ completed, title }),
    });
  },

  async remove(id) {
    return apiFetch(`/todos/${id}`, {
      method: 'DELETE',
    });
  },
};
