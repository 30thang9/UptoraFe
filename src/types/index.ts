// Enums
export const MonitorType = {
  Http: 1,
  Ping: 2,
  TcpPort: 3,
  SslCertificate: 4,
  Heartbeat: 5,
  Dns: 6,
} as const;

export const MonitorStatus = {
  Pending: 0,
  Up: 1,
  Down: 2,
  Degraded: 3,
  Paused: 4,
  Maintenance: 5,
} as const;

export const NotificationChannelType = {
  Email: 1,
  Slack: 2,
  Webhook: 3,
  MsTeams: 4,
  Telegram: 5,
} as const;

export type MonitorType = typeof MonitorType[keyof typeof MonitorType];
export type MonitorStatus = typeof MonitorStatus[keyof typeof MonitorStatus];
export type NotificationChannelType = typeof NotificationChannelType[keyof typeof NotificationChannelType];

// Base types
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PagedResponse<T> {
  data: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// User and Auth types
export interface User extends BaseEntity {
  email: string;
  userName: string;
  emailConfirmed: boolean;
  twoFactorEnabled: boolean;
  version?: number[];
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresAt: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  userName: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
}

// Monitor types
export interface MonitorConfigurationObject {
  // HTTP specific
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  httpTimeout?: number;
  followRedirects?: boolean;
  expectedStatusCode?: number;
  expectedContent?: string;
  
  // Ping specific
  pingTimeout?: number;
  
  // TCP specific
  port?: number;
  tcpTimeout?: number;
  
  // SSL specific
  daysBeforeExpiry?: number;
  
  // DNS specific
  recordType?: string;
  expectedValue?: string;
  dnsTimeout?: number;
}

export interface Monitor extends BaseEntity {
  name: string;
  target?: string;
  type: MonitorType;
  intervalSeconds: number;
  isActive: boolean;
  heartbeatToken?: string;
  configuration: MonitorConfigurationObject;
  currentStatus: MonitorStatus;
  ongoingIncidentId?: string;
  lastCheckAt?: Date;
  nextCheckTime: Date;
  tenantId: string;
}

export interface CreateMonitorRequest {
  name: string;
  target?: string;
  type: MonitorType;
  intervalSeconds: number;
  isActive: boolean;
  configuration: MonitorConfigurationObject;
}

// Incident types
export interface Incident extends BaseEntity {
  monitorId: string;
  triggeringStatus: MonitorStatus;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in milliseconds
  rootCause?: string;
  tenantId: string;
  monitor?: Monitor;
}

export interface ReportIncidentRequest {
  triggeringStatus: MonitorStatus;
  rootCause?: string;
}

export interface UpdateIncidentRootCauseRequest {
  rootCause: string;
}

// Notification Channel types
export interface NotificationChannel extends BaseEntity {
  name: string;
  type: NotificationChannelType;
  isEnabled: boolean;
  configuration: Record<string, unknown>;
  tenantId: string;
}

// Status Page types
export interface StatusPage extends BaseEntity {
  name: string;
  description?: string;
  isPublic: boolean;
  customDomain?: string;
  tenantId: string;
  monitors: Monitor[];
}

// Maintenance Window types
export interface MaintenanceWindow extends BaseEntity {
  name: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  monitorId: string;
  tenantId: string;
  monitor?: Monitor;
}

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T;
  message?: string;
  success: boolean;
  errors?: string[];
  totalCount?: number;
  pageNumber?: number;
  pageSize?: number;
  totalPages?: number;
  hasPreviousPage?: boolean;
  hasNextPage?: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}