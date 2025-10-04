// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5082/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Application Configuration
export const APP_CONFIG = {
  NAME: 'Uptora',
  VERSION: '1.0.0',
  DESCRIPTION: 'Modern monitoring platform for your services',
  REFRESH_INTERVAL: 30000, // 30 seconds
  TOAST_DURATION: 4000,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
  MAX_PAGE_SIZE: 100,
};

// Monitor Types
export const MONITOR_TYPES = {
  HTTP: {
    value: 1,
    label: 'HTTP',
    description: 'Monitor HTTP/HTTPS endpoints',
    icon: '🌐',
  },
  PING: {
    value: 2,
    label: 'Ping',
    description: 'Monitor host availability using ICMP ping',
    icon: '📡',
  },
  TCP_PORT: {
    value: 3,
    label: 'TCP Port',
    description: 'Monitor TCP port availability',
    icon: '🔌',
  },
  SSL_CERTIFICATE: {
    value: 4,
    label: 'SSL Certificate',
    description: 'Monitor SSL certificate expiration',
    icon: '🔒',
  },
  HEARTBEAT: {
    value: 5,
    label: 'Heartbeat',
    description: 'Monitor using heartbeat signals',
    icon: '💓',
  },
  DNS: {
    value: 6,
    label: 'DNS',
    description: 'Monitor DNS record resolution',
    icon: '🌍',
  },
};

// Monitor Status
export const MONITOR_STATUS = {
  PENDING: {
    value: 0,
    label: 'Pending',
    color: 'gray',
    description: 'Monitor has not been checked yet',
  },
  UP: {
    value: 1,
    label: 'Up',
    color: 'green',
    description: 'Monitor is online and responding correctly',
  },
  DOWN: {
    value: 2,
    label: 'Down',
    color: 'red',
    description: 'Monitor is offline or not responding',
  },
  DEGRADED: {
    value: 3,
    label: 'Degraded',
    color: 'yellow',
    description: 'Monitor is online but performance is slow',
  },
  PAUSED: {
    value: 4,
    label: 'Paused',
    color: 'gray',
    description: 'Monitor has been intentionally paused',
  },
  MAINTENANCE: {
    value: 5,
    label: 'Maintenance',
    color: 'blue',
    description: 'Monitor is in maintenance mode',
  },
};

// Notification Channel Types
export const NOTIFICATION_CHANNEL_TYPES = {
  EMAIL: {
    value: 1,
    label: 'Email',
    description: 'Send notifications via email',
    icon: '📧',
  },
  SLACK: {
    value: 2,
    label: 'Slack',
    description: 'Send notifications to Slack channels',
    icon: '💬',
  },
  WEBHOOK: {
    value: 3,
    label: 'Webhook',
    description: 'Send HTTP requests to custom endpoints',
    icon: '🔗',
  },
  MS_TEAMS: {
    value: 4,
    label: 'Microsoft Teams',
    description: 'Send notifications to Microsoft Teams',
    icon: '👥',
  },
  TELEGRAM: {
    value: 5,
    label: 'Telegram',
    description: 'Send notifications via Telegram bot',
    icon: '📱',
  },
};

// Check Intervals
export const CHECK_INTERVALS = [
  { value: 60, label: '1 minute', description: 'Check every minute' },
  { value: 300, label: '5 minutes', description: 'Check every 5 minutes' },
  { value: 600, label: '10 minutes', description: 'Check every 10 minutes' },
  { value: 1800, label: '30 minutes', description: 'Check every 30 minutes' },
  { value: 3600, label: '1 hour', description: 'Check every hour' },
  { value: 7200, label: '2 hours', description: 'Check every 2 hours' },
  { value: 14400, label: '4 hours', description: 'Check every 4 hours' },
  { value: 86400, label: '1 day', description: 'Check once per day' },
];

// HTTP Methods
export const HTTP_METHODS = [
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
  'HEAD',
  'OPTIONS',
];

// DNS Record Types
export const DNS_RECORD_TYPES = [
  'A',
  'AAAA',
  'CNAME',
  'MX',
  'TXT',
  'NS',
  'SOA',
  'SRV',
  'PTR',
];

// Status Page Themes
export const STATUS_PAGE_THEMES = [
  { value: 'default', label: 'Default', description: 'Clean and minimal design' },
  { value: 'dark', label: 'Dark', description: 'Dark theme for better contrast' },
  { value: 'colorful', label: 'Colorful', description: 'Bright and colorful design' },
  { value: 'minimal', label: 'Minimal', description: 'Ultra-minimal design' },
];

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error - please check your connection',
  SERVER_ERROR: 'Server error - please try again later',
  UNAUTHORIZED: 'You are not authorized to perform this action',
  FORBIDDEN: 'Access denied',
  NOT_FOUND: 'The requested resource was not found',
  VALIDATION_ERROR: 'Please check your input and try again',
  UNKNOWN_ERROR: 'An unexpected error occurred',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  MONITOR_CREATED: 'Monitor created successfully',
  MONITOR_UPDATED: 'Monitor updated successfully',
  MONITOR_DELETED: 'Monitor deleted successfully',
  INCIDENT_CREATED: 'Incident created successfully',
  INCIDENT_UPDATED: 'Incident updated successfully',
  NOTIFICATION_SENT: 'Notification sent successfully',
  SETTINGS_SAVED: 'Settings saved successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_PREFERENCES: 'userPreferences',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Query Keys
export const QUERY_KEYS = {
  MONITORS: 'monitors',
  INCIDENTS: 'incidents',
  STATUS_PAGES: 'status-pages',
  NOTIFICATION_CHANNELS: 'notification-channels',
  USER_PROFILE: 'user-profile',
  DASHBOARD: 'dashboard',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/',
  MONITORS: '/monitors',
  MONITORS_NEW: '/monitors/new',
  INCIDENTS: '/incidents',
  STATUS_PAGES: '/status-pages',
  STATUS_PAGES_NEW: '/status-pages/new',
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_NEW: '/notifications/new',
  SETTINGS: '/settings',
  TEST: '/test',
};
