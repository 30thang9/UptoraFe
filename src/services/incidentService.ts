import { apiClient } from './api';
import type { Incident } from '../types';

export const incidentService = {
  async getIncidentById(id: string): Promise<Incident> {
    const response = await apiClient.get<Incident>(`/incidents/${id}`);
    return response.data!;
  },

  async updateIncidentRootCause(id: string, rootCause: string): Promise<Incident> {
    const response = await apiClient.put<Incident>(`/incidents/${id}`, { rootCause });
    return response.data!;
  },
};