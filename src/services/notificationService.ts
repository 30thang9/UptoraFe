import { apiClient } from './api';
import type { NotificationChannel, NotificationChannelType } from '../types';

export interface CreateNotificationChannelRequest {
  name: string;
  type: NotificationChannelType;
  isEnabled: boolean;
  configuration: Record<string, unknown>;
}

export interface UpdateNotificationChannelRequest {
  name?: string;
  isEnabled?: boolean;
  configuration?: Record<string, unknown>;
}

export interface NotificationChannel {
  id: string;
  name: string;
  type: NotificationChannelType;
  isEnabled: boolean;
  configuration: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  tenantId: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'incident' | 'uptime' | 'maintenance' | 'custom';
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationLog {
  id: string;
  channelId: string;
  channelName: string;
  channelType: NotificationChannelType;
  recipient: string;
  subject: string;
  body: string;
  status: 'pending' | 'sent' | 'failed' | 'delivered';
  sentAt?: string;
  deliveredAt?: string;
  errorMessage?: string;
  createdAt: string;
}

class NotificationService {
  // Notification Channels
  async getNotificationChannels(): Promise<NotificationChannel[]> {
    const response = await apiClient.get<NotificationChannel[]>('/notification-channels');
    return response.data as NotificationChannel[];
  }

  async getNotificationChannelById(id: string): Promise<NotificationChannel> {
    const response = await apiClient.get<NotificationChannel>(`/notification-channels/${id}`);
    return response.data as NotificationChannel;
  }

  async createNotificationChannel(data: CreateNotificationChannelRequest): Promise<NotificationChannel> {
    const response = await apiClient.post<NotificationChannel>('/notification-channels', data);
    return response.data as NotificationChannel;
  }

  async updateNotificationChannel(id: string, data: UpdateNotificationChannelRequest): Promise<NotificationChannel> {
    const response = await apiClient.put<NotificationChannel>(`/notification-channels/${id}`, data);
    return response.data as NotificationChannel;
  }

  async deleteNotificationChannel(id: string): Promise<void> {
    await apiClient.delete(`/notification-channels/${id}`);
  }

  async testNotificationChannel(id: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(`/notification-channels/${id}/test`);
    return response.data as { success: boolean; message: string }
  }

  // Notification Templates
  async getNotificationTemplates(): Promise<NotificationTemplate[]> {
    const response = await apiClient.get<NotificationTemplate[]>('/notification-templates');
    return response.data as NotificationTemplate[];
  }

  async getNotificationTemplateById(id: string): Promise<NotificationTemplate> {
    const response = await apiClient.get<NotificationTemplate>(`/notification-templates/${id}`);
    return response.data as NotificationTemplate;
  }

  async createNotificationTemplate(data: Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<NotificationTemplate> {
    const response = await apiClient.post<NotificationTemplate>('/notification-templates', data);
    return response.data as NotificationTemplate;
  }

  async updateNotificationTemplate(id: string, data: Partial<Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>>): Promise<NotificationTemplate> {
    const response = await apiClient.put<NotificationTemplate>(`/notification-templates/${id}`, data);
    return response.data as NotificationTemplate;
  }

  async deleteNotificationTemplate(id: string): Promise<void> {
    await apiClient.delete(`/notification-templates/${id}`);
  }

  // Notification Logs
  async getNotificationLogs(page: number = 1, limit: number = 20, filters?: {
    channelId?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<{ data: NotificationLog[]; totalCount: number; totalPages: number }> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(filters?.channelId && { channelId: filters.channelId }),
      ...(filters?.status && { status: filters.status }),
      ...(filters?.startDate && { startDate: filters.startDate }),
      ...(filters?.endDate && { endDate: filters.endDate }),
    });

    const response = await apiClient.get<{ data: NotificationLog[]; totalCount: number; totalPages: number }>(`/notification-logs?${params}`);
    return response.data as { data: NotificationLog[]; totalCount: number; totalPages: number };
  }

  async getNotificationLogById(id: string): Promise<NotificationLog> {
    const response = await apiClient.get<NotificationLog>(`/notification-logs/${id}`);
    return response.data as NotificationLog;
  }

  async resendNotification(id: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(`/notification-logs/${id}/resend`);
    return response.data as { success: boolean; message: string }
  }

  // Notification Settings
  async getNotificationSettings(): Promise<{
    emailNotifications: boolean;
    slackNotifications: boolean;
    webhookNotifications: boolean;
    teamsNotifications: boolean;
    telegramNotifications: boolean;
    quietHours: {
      enabled: boolean;
      startTime: string;
      endTime: string;
      timezone: string;
    };
    escalationRules: Array<{
      id: string;
      name: string;
      conditions: Record<string, unknown>;
      actions: Array<{
        type: string;
        channelId: string;
        delay: number;
      }>;
      isEnabled: boolean;
    }>;
  }> {
    const response = await apiClient.get('/notification-settings');
    return response.data as {
      emailNotifications: boolean;
      slackNotifications: boolean;
      webhookNotifications: boolean;
      teamsNotifications: boolean;
      telegramNotifications: boolean;
      quietHours: {
        enabled: boolean;
        startTime: string;
        endTime: string;
        timezone: string;
      };
      escalationRules: Array<{
        id: string;
        name: string;
        conditions: Record<string, unknown>;
        actions: Array<{
          type: string;
          channelId: string;
          delay: number;
        }>;
        isEnabled: boolean;
      }>;
    };
  }

  async updateNotificationSettings(settings: Partial<{
    emailNotifications: boolean;
    slackNotifications: boolean;
    webhookNotifications: boolean;
    teamsNotifications: boolean;
    telegramNotifications: boolean;
    quietHours: {
      enabled: boolean;
      startTime: string;
      endTime: string;
      timezone: string;
    };
  }>): Promise<void> {
    await apiClient.put('/notification-settings', settings);
  }

  // Notification Statistics
  async getNotificationStats(timeRange: '24h' | '7d' | '30d' = '7d'): Promise<{
    totalSent: number;
    totalFailed: number;
    successRate: number;
    byChannel: Array<{
      channelType: NotificationChannelType;
      sent: number;
      failed: number;
      successRate: number;
    }>;
    byHour: Array<{
      hour: number;
      sent: number;
      failed: number;
    }>;
  }> {
    const response = await apiClient.get(`/notification-stats?timeRange=${timeRange}`);
    return response.data as {
      totalSent: number;
      totalFailed: number;
      successRate: number;
      byChannel: Array<{
        channelType: NotificationChannelType;
        sent: number;
        failed: number;
        successRate: number;
      }>;
      byHour: Array<{
        hour: number;
        sent: number;
        failed: number;
      }>;
    };
  }
}

export const notificationService = new NotificationService();
