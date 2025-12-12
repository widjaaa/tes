import { apiFetch } from './api';

export async function fetchInsight(userId) {
  return apiFetch(`/insight/${userId}`);
}
