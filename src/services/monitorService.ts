import { apiClient } from './api';
import type { Monitor, CreateMonitorRequest, PagedResponse, Incident, ReportIncidentRequest } from '../types';

export const monitorService = {
  async getMonitors(pageNumber: number = 1, pageSize: number = 10): Promise<PagedResponse<Monitor>> {
    const response = await apiClient.get<PagedResponse<Monitor>>('/monitors', {
      params: { pageNumber, pageSize }
    });
    return response.data!;
  },

  async createMonitor(monitor: CreateMonitorRequest): Promise<Monitor> {
    const response = await apiClient.post<Monitor>('/monitors', monitor);
    return response.data!;
  },

  async pauseMonitor(monitorId: string): Promise<void> {
    await apiClient.post(`/monitors/${monitorId}/pause`);
  },

  async resumeMonitor(monitorId: string): Promise<void> {
    await apiClient.post(`/monitors/${monitorId}/resume`);
  },

  async assignNotificationChannel(monitorId: string, channelId: string): Promise<void> {
    await apiClient.post(`/monitors/${monitorId}/notification-channels/${channelId}`);
  },

  async unassignNotificationChannel(monitorId: string, channelId: string): Promise<void> {
    await apiClient.delete(`/monitors/${monitorId}/notification-channels/${channelId}`);
  },

  async getIncidentsForMonitor(monitorId: string, pageNumber: number = 1, pageSize: number = 10): Promise<PagedResponse<Incident>> {
    const response = await apiClient.get<PagedResponse<Incident>>(`/monitors/${monitorId}/incidents`, {
      params: { pageNumber, pageSize }
    });
    return response.data!;
  },

  async reportIncident(monitorId: string, incident: ReportIncidentRequest): Promise<Incident> {
    const response = await apiClient.post<Incident>(`/monitors/${monitorId}/report-incident`, incident);
    return response.data!;
  },
};