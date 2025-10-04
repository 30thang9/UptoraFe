import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, 
  Plus, 
  Mail, 
  MessageSquare, 
  Webhook, 
  Settings,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { NotificationChannelType } from '../../types';

const NotificationsPage: React.FC = () => {
  // Mock data - in real app this would come from API
  const notificationChannels = [
    {
      id: '1',
      name: 'Email Alerts',
      type: NotificationChannelType.Email,
      isEnabled: true,
      configuration: {
        email: 'admin@example.com',
        subject: 'Uptora Alert: {monitor_name} is {status}',
      },
    },
    {
      id: '2',
      name: 'Slack Notifications',
      type: NotificationChannelType.Slack,
      isEnabled: true,
      configuration: {
        webhookUrl: 'https://hooks.slack.com/services/...',
        channel: '#alerts',
      },
    },
    {
      id: '3',
      name: 'Webhook Endpoint',
      type: NotificationChannelType.Webhook,
      isEnabled: false,
      configuration: {
        url: 'https://api.example.com/webhook',
        method: 'POST',
        headers: {
          'Authorization': 'Bearer token',
        },
      },
    },
    {
      id: '4',
      name: 'Telegram Bot',
      type: NotificationChannelType.Telegram,
      isEnabled: true,
      configuration: {
        botToken: '123456789:ABC...',
        chatId: '@channel_name',
      },
    },
  ];

  const getTypeIcon = (type: NotificationChannelType) => {
    switch (type) {
      case NotificationChannelType.Email:
        return <Mail className="h-5 w-5" />;
      case NotificationChannelType.Slack:
        return <MessageSquare className="h-5 w-5" />;
      case NotificationChannelType.Webhook:
        return <Webhook className="h-5 w-5" />;
      case NotificationChannelType.MsTeams:
        return <MessageSquare className="h-5 w-5" />;
      case NotificationChannelType.Telegram:
        return <MessageSquare className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getTypeLabel = (type: NotificationChannelType) => {
    switch (type) {
      case NotificationChannelType.Email:
        return 'Email';
      case NotificationChannelType.Slack:
        return 'Slack';
      case NotificationChannelType.Webhook:
        return 'Webhook';
      case NotificationChannelType.MsTeams:
        return 'Microsoft Teams';
      case NotificationChannelType.Telegram:
        return 'Telegram';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notification Channels</h1>
          <p className="mt-1 text-sm text-gray-500">
            Configure how you receive alerts and notifications
          </p>
        </div>
        <Link
          to="/notifications/new"
          className="btn btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Channel
        </Link>
      </div>

      {/* Notification Channels List */}
      {notificationChannels.length === 0 ? (
        <div className="card text-center py-12">
          <Bell className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No notification channels</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating a new notification channel.
          </p>
          <div className="mt-6">
            <Link
              to="/notifications/new"
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Channel
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notificationChannels.map((channel) => (
            <div key={channel.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {getTypeIcon(channel.type)}
                  <h3 className="ml-2 text-lg font-medium text-gray-900">
                    {channel.name}
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      channel.isEnabled
                        ? 'text-success-800 bg-success-100'
                        : 'text-gray-800 bg-gray-100'
                    }`}
                  >
                    {channel.isEnabled ? (
                      <>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Enabled
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3 mr-1" />
                        Disabled
                      </>
                    )}
                  </span>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Settings className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-medium text-gray-500">Type:</span>
                <span className="ml-1 text-sm text-gray-900">
                  {getTypeLabel(channel.type)}
                </span>
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-medium text-gray-500">Configuration:</span>
                <div className="mt-1 space-y-1">
                  {Object.entries(channel.configuration).map(([key, value]) => (
                    <div key={key} className="text-sm text-gray-600">
                      <span className="font-medium">{key}:</span>{' '}
                      <span className="text-gray-500">
                        {typeof value === 'string' && value.length > 30
                          ? `${value.substring(0, 30)}...`
                          : String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button
                  className={`btn ${
                    channel.isEnabled ? 'btn-secondary' : 'btn-success'
                  } text-xs`}
                >
                  {channel.isEnabled ? 'Disable' : 'Enable'}
                </button>
                <div className="flex space-x-2">
                  <button className="btn btn-secondary text-xs">
                    Test
                  </button>
                  <button className="btn btn-primary text-xs">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Setup Guide */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Setup Guide</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Mail className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="mt-2 text-sm font-medium text-gray-900">Email</h4>
            <p className="mt-1 text-xs text-gray-500">
              Send alerts to email addresses
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="mt-2 text-sm font-medium text-gray-900">Slack</h4>
            <p className="mt-1 text-xs text-gray-500">
              Post messages to Slack channels
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Webhook className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="mt-2 text-sm font-medium text-gray-900">Webhook</h4>
            <p className="mt-1 text-xs text-gray-500">
              Send HTTP requests to custom endpoints
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-primary-600" />
            </div>
            <h4 className="mt-2 text-sm font-medium text-gray-900">Teams</h4>
            <p className="mt-1 text-xs text-gray-500">
              Send notifications to Microsoft Teams
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
