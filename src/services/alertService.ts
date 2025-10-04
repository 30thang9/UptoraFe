import { apiClient } from './api';

export interface AlertRule {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
  conditions: AlertCondition[];
  actions: AlertAction[];
  cooldownPeriod: number; // in minutes
  lastTriggered?: string;
  createdAt: string;
  updatedAt: string;
  tenantId: string;
}

export interface AlertCondition {
  id: string;
  type: 'monitor_status' | 'response_time' | 'uptime' | 'custom';
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'contains' | 'not_contains';
  value: string | number;
  monitorId?: string;
  timeWindow?: number; // in minutes
}

export interface AlertAction {
  id: string;
  type: 'notification' | 'webhook' | 'email' | 'slack' | 'teams' | 'telegram';
  configuration: Record<string, unknown>;
  delay: number; // in seconds
}

export interface Alert {
  id: string;
  ruleId: string;
  ruleName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'acknowledged' | 'resolved' | 'suppressed';
  title: string;
  description: string;
  triggeredAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  acknowledgedBy?: string;
  resolvedBy?: string;
  metadata: Record<string, unknown>;
  tenantId: string;
}

export interface AlertSummary {
  total: number;
  active: number;
  acknowledged: number;
  resolved: number;
  bySeverity: {
    low: number;
    medium: number;
    high: number;
    critical: number;
  };
  recentAlerts: Alert[];
}

class AlertService {
  // Alert Rules
  async getAlertRules(): Promise<AlertRule[]> {
    const response = await apiClient.get<AlertRule[]>('/alert-rules');
    return response.data;
  }

  async getAlertRuleById(id: string): Promise<AlertRule> {
    const response = await apiClient.get<AlertRule>(`/alert-rules/${id}`);
    return response.data;
  }

  async createAlertRule(data: Omit<AlertRule, 'id' | 'createdAt' | 'updatedAt' | 'tenantId'>): Promise<AlertRule> {
    const response = await apiClient.post<AlertRule>('/alert-rules', data);
    return response.data;
  }

  async updateAlertRule(id: string, data: Partial<Omit<AlertRule, 'id' | 'createdAt' | 'updatedAt' | 'tenantId'>>): Promise<AlertRule> {
    const response = await apiClient.put<AlertRule>(`/alert-rules/${id}`, data);
    return response.data;
  }

  async deleteAlertRule(id: string): Promise<void> {
    await apiClient.delete(`/alert-rules/${id}`);
  }

  async testAlertRule(id: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(`/alert-rules/${id}/test`);
    return response.data;
  }

  // Alerts
  async getAlerts(page: number = 1, limit: number = 20, filters?: {
    status?: string;
    severity?: string;
    ruleId?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<{ data: Alert[]; totalCount: number; totalPages: number }> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(filters?.status && { status: filters.status }),
      ...(filters?.severity && { severity: filters.severity }),
      ...(filters?.ruleId && { ruleId: filters.ruleId }),
      ...(filters?.startDate && { startDate: filters.startDate }),
      ...(filters?.endDate && { endDate: filters.endDate }),
    });

    const response = await apiClient.get<{ data: Alert[]; totalCount: number; totalPages: number }>(`/alerts?${params}`);
    return response.data;
  }

  async getAlertById(id: string): Promise<Alert> {
    const response = await apiClient.get<Alert>(`/alerts/${id}`);
    return response.data;
  }

  async acknowledgeAlert(id: string, acknowledgedBy: string): Promise<Alert> {
    const response = await apiClient.post<Alert>(`/alerts/${id}/acknowledge`, { acknowledgedBy });
    return response.data;
  }

  async resolveAlert(id: string, resolvedBy: string, resolution?: string): Promise<Alert> {
    const response = await apiClient.post<Alert>(`/alerts/${id}/resolve`, { resolvedBy, resolution });
    return response.data;
  }

  async suppressAlert(id: string, suppressedBy: string, reason: string, until?: string): Promise<Alert> {
    const response = await apiClient.post<Alert>(`/alerts/${id}/suppress`, { suppressedBy, reason, until });
    return response.data;
  }

  async bulkAcknowledge(alertIds: string[], acknowledgedBy: string): Promise<{ success: boolean; count: number }> {
    const response = await apiClient.post<{ success: boolean; count: number }>('/alerts/bulk-acknowledge', {
      alertIds,
      acknowledgedBy,
    });
    return response.data;
  }

  async bulkResolve(alertIds: string[], resolvedBy: string): Promise<{ success: boolean; count: number }> {
    const response = await apiClient.post<{ success: boolean; count: number }>('/alerts/bulk-resolve', {
      alertIds,
      resolvedBy,
    });
    return response.data;
  }

  // Alert Summary
  async getAlertSummary(timeRange: '24h' | '7d' | '30d' = '24h'): Promise<AlertSummary> {
    const response = await apiClient.get<AlertSummary>(`/alerts/summary?timeRange=${timeRange}`);
    return response.data;
  }

  // Alert Statistics
  async getAlertStats(timeRange: '24h' | '7d' | '30d' = '24h'): Promise<{
    totalAlerts: number;
    avgResolutionTime: number; // in minutes
    alertTrend: Array<{
      date: string;
      count: number;
      severity: string;
    }>;
    topRules: Array<{
      ruleId: string;
      ruleName: string;
      count: number;
    }>;
    resolutionTimeBySeverity: Array<{
      severity: string;
      avgResolutionTime: number;
    }>;
  }> {
    const response = await apiClient.get(`/alerts/stats?timeRange=${timeRange}`);
    return response.data;
  }

  // Alert Settings
  async getAlertSettings(): Promise<{
    globalCooldown: number;
    maxAlertsPerMinute: number;
    escalationRules: Array<{
      id: string;
      name: string;
      delay: number;
      actions: AlertAction[];
    }>;
    maintenanceWindows: Array<{
      id: string;
      name: string;
      startTime: string;
      endTime: string;
      timezone: string;
      isEnabled: boolean;
    }>;
  }> {
    const response = await apiClient.get('/alert-settings');
    return response.data;
  }

  async updateAlertSettings(settings: Partial<{
    globalCooldown: number;
    maxAlertsPerMinute: number;
  }>): Promise<void> {
    await apiClient.put('/alert-settings', settings);
  }
}

export const alertService = new AlertService();
