import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save, Mail, MessageSquare, Webhook, Settings } from 'lucide-react';
import { NotificationChannelType } from '../../types';
import toast from 'react-hot-toast';

interface NotificationChannelFormData {
  name: string;
  type: NotificationChannelType;
  isEnabled: boolean;
  configuration: Record<string, unknown>;
}

const CreateNotificationChannelPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedType, setSelectedType] = useState<NotificationChannelType>(NotificationChannelType.Email);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NotificationChannelFormData>({
    defaultValues: {
      isEnabled: true,
      configuration: {},
    },
  });

  const createChannelMutation = useMutation({
    mutationFn: (data: NotificationChannelFormData) => {
      // TODO: Implement API call to create notification channel
      return Promise.resolve({ id: '1', ...data });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notification-channels'] });
      toast.success('Notification channel created successfully!');
      navigate('/notifications');
    },
    onError: (error: unknown) => {
      toast.error(error instanceof Error ? error.message : 'Failed to create notification channel');
    },
  });

  const onSubmit = (data: NotificationChannelFormData) => {
    createChannelMutation.mutate(data);
  };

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
        return <Settings className="h-5 w-5" />;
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

  const renderTypeSpecificFields = () => {
    switch (selectedType) {
      case NotificationChannelType.Email:
        return (
          <>
            <div>
              <label className="label">Email Address</label>
              <input
                {...register('configuration.email', { required: 'Email address is required' })}
                type="email"
                className="input"
                placeholder="admin@example.com"
              />
              {errors.configuration?.email && (
                <p className="mt-1 text-sm text-danger-600">Email address is required</p>
              )}
            </div>
            <div>
              <label className="label">Subject Template</label>
              <input
                {...register('configuration.subject')}
                type="text"
                className="input"
                placeholder="Uptora Alert: {monitor_name} is {status}"
              />
            </div>
          </>
        );
      case NotificationChannelType.Slack:
        return (
          <>
            <div>
              <label className="label">Webhook URL</label>
              <input
                {...register('configuration.webhookUrl', { required: 'Webhook URL is required' })}
                type="url"
                className="input"
                placeholder="https://hooks.slack.com/services/..."
              />
              {errors.configuration?.webhookUrl && (
                <p className="mt-1 text-sm text-danger-600">Webhook URL is required</p>
              )}
            </div>
            <div>
              <label className="label">Channel</label>
              <input
                {...register('configuration.channel')}
                type="text"
                className="input"
                placeholder="#alerts"
              />
            </div>
            <div>
              <label className="label">Username</label>
              <input
                {...register('configuration.username')}
                type="text"
                className="input"
                placeholder="Uptora Bot"
              />
            </div>
          </>
        );
      case NotificationChannelType.Webhook:
        return (
          <>
            <div>
              <label className="label">Webhook URL</label>
              <input
                {...register('configuration.url', { required: 'Webhook URL is required' })}
                type="url"
                className="input"
                placeholder="https://api.example.com/webhook"
              />
              {errors.configuration?.url && (
                <p className="mt-1 text-sm text-danger-600">Webhook URL is required</p>
              )}
            </div>
            <div>
              <label className="label">HTTP Method</label>
              <select {...register('configuration.method')} className="input">
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="PATCH">PATCH</option>
              </select>
            </div>
            <div>
              <label className="label">Headers (JSON)</label>
              <textarea
                {...register('configuration.headers')}
                className="input"
                rows={3}
                placeholder='{"Authorization": "Bearer token", "Content-Type": "application/json"}'
              />
            </div>
          </>
        );
      case NotificationChannelType.MsTeams:
        return (
          <>
            <div>
              <label className="label">Webhook URL</label>
              <input
                {...register('configuration.webhookUrl', { required: 'Webhook URL is required' })}
                type="url"
                className="input"
                placeholder="https://outlook.office.com/webhook/..."
              />
              {errors.configuration?.webhookUrl && (
                <p className="mt-1 text-sm text-danger-600">Webhook URL is required</p>
              )}
            </div>
            <div>
              <label className="label">Title</label>
              <input
                {...register('configuration.title')}
                type="text"
                className="input"
                placeholder="Uptora Monitoring"
              />
            </div>
          </>
        );
      case NotificationChannelType.Telegram:
        return (
          <>
            <div>
              <label className="label">Bot Token</label>
              <input
                {...register('configuration.botToken', { required: 'Bot token is required' })}
                type="text"
                className="input"
                placeholder="123456789:ABC..."
              />
              {errors.configuration?.botToken && (
                <p className="mt-1 text-sm text-danger-600">Bot token is required</p>
              )}
            </div>
            <div>
              <label className="label">Chat ID</label>
              <input
                {...register('configuration.chatId', { required: 'Chat ID is required' })}
                type="text"
                className="input"
                placeholder="@channel_name or 123456789"
              />
              {errors.configuration?.chatId && (
                <p className="mt-1 text-sm text-danger-600">Chat ID is required</p>
              )}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/notifications')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Notification Channel</h1>
          <p className="mt-1 text-sm text-gray-500">
            Set up a new notification channel to receive alerts
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Basic Information */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="label">Channel Name</label>
                <input
                  {...register('name', { required: 'Channel name is required' })}
                  type="text"
                  className="input"
                  placeholder="My Email Alerts"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-danger-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Channel Type</label>
                <select
                  {...register('type', { required: 'Channel type is required' })}
                  value={selectedType}
                  onChange={(e) => setSelectedType(Number(e.target.value) as NotificationChannelType)}
                  className="input"
                >
                  {Object.entries(NotificationChannelType)
                    .filter(([, value]) => typeof value === 'number')
                    .map(([key, value]) => (
                      <option key={key} value={value}>
                        {getTypeLabel(value as NotificationChannelType)}
                      </option>
                    ))}
                </select>
              </div>

              <div className="flex items-center">
                <input
                  {...register('isEnabled')}
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Enable this channel
                </label>
              </div>
            </div>
          </div>

          {/* Type-specific Configuration */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              {getTypeIcon(selectedType)}
              <span className="ml-2">{getTypeLabel(selectedType)} Configuration</span>
            </h3>
            <div className="space-y-4">
              {renderTypeSpecificFields()}
            </div>
          </div>
        </div>

        {/* Test Configuration */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Test Configuration</h3>
          <p className="text-sm text-gray-600 mb-4">
            Test your notification channel to ensure it's working correctly.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => toast.success('Test notification sent!')}
          >
            Send Test Notification
          </button>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/notifications')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createChannelMutation.isPending}
            className="btn btn-primary flex items-center"
          >
            {createChannelMutation.isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Channel
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNotificationChannelPage;
