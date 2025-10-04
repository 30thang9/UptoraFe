import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Mail, 
  Slack, 
  Webhook, 
  MessageSquare, 
  Send,
  RefreshCw,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';
import DataTable from '../../components/DataTable';
import EmptyState from '../../components/EmptyState';
import TimeAgo from '../../components/TimeAgo';
import { notificationService } from '../../services/notificationService';
import type { NotificationLog, NotificationChannelType } from '../../types';

const NotificationLogsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    channelId: '',
    status: '',
    startDate: '',
    endDate: '',
  });

  const { data: logsData, isLoading, refetch } = useQuery({
    queryKey: ['notification-logs', page, filters],
    queryFn: () => notificationService.getNotificationLogs(page, 20, filters),
    refetchInterval: 30000,
  });

  const { data: channelsData } = useQuery({
    queryKey: ['notification-channels'],
    queryFn: () => notificationService.getNotificationChannels(),
  });

  const breadcrumbItems = [
    { label: 'Notifications', href: '/notifications' },
    { label: 'Logs', current: true },
  ];

  const getChannelIcon = (type: NotificationChannelType) => {
    switch (type) {
      case 'Email':
        return <Mail className="h-4 w-4" />;
      case 'Slack':
        return <Slack className="h-4 w-4" />;
      case 'Webhook':
        return <Webhook className="h-4 w-4" />;
      case 'MsTeams':
        return <MessageSquare className="h-4 w-4" />;
      case 'Telegram':
        return <Send className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
      case 'delivered':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      sent: { label: 'Sent', className: 'bg-green-100 text-green-800' },
      delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800' },
      failed: { label: 'Failed', className: 'bg-red-100 text-red-800' },
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {getStatusIcon(status)}
        <span className="ml-1">{config.label}</span>
      </span>
    );
  };

  const columns = [
    {
      key: 'channelName' as keyof NotificationLog,
      label: 'Channel',
      sortable: true,
      render: (value: string, item: NotificationLog) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-8 w-8">
            <div className="h-8 w-8 rounded-md bg-gray-100 flex items-center justify-center">
              {getChannelIcon(item.channelType)}
            </div>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{item.channelType}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'recipient' as keyof NotificationLog,
      label: 'Recipient',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-900 truncate max-w-xs" title={value}>
          {value}
        </div>
      ),
    },
    {
      key: 'subject' as keyof NotificationLog,
      label: 'Subject',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-900 truncate max-w-xs" title={value}>
          {value}
        </div>
      ),
    },
    {
      key: 'status' as keyof NotificationLog,
      label: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: 'sentAt' as keyof NotificationLog,
      label: 'Sent At',
      sortable: true,
      render: (value: string) => value ? <TimeAgo date={value} /> : '-',
    },
    {
      key: 'deliveredAt' as keyof NotificationLog,
      label: 'Delivered At',
      sortable: true,
      render: (value: string) => value ? <TimeAgo date={value} /> : '-',
    },
  ];

  const handleResend = async (logId: string) => {
    try {
      await notificationService.resendNotification(logId);
      refetch();
    } catch (error) {
      console.error('Failed to resend notification:', error);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Exporting notification logs...');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const logs = logsData?.data || [];
  const channels = channelsData || [];

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Notification Logs
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage notification delivery logs
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <button
            onClick={handleExport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Channel
            </label>
            <select
              value={filters.channelId}
              onChange={(e) => handleFilterChange('channelId', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">All Channels</option>
              {channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name} ({channel.type})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">All Statuses</option>
              <option value="sent">Sent</option>
              <option value="delivered">Delivered</option>
              <option value="failed">Failed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            />
          </div>
        </div>
      </div>

      {/* Logs Table */}
      {logs.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No notification logs found"
          description="Notification logs will appear here once notifications are sent."
        />
      ) : (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Notification Logs ({logsData?.totalCount || 0})
            </h3>
          </div>
          <DataTable
            data={logs}
            columns={columns}
            onRowClick={(log) => {
              // TODO: Open log details modal
              console.log('View log details:', log.id);
            }}
            emptyMessage="No notification logs available"
          />
          
          {/* Pagination */}
          {logsData && logsData.totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {((page - 1) * 20) + 1} to {Math.min(page * 20, logsData.totalCount)} of {logsData.totalCount} results
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page >= logsData.totalPages}
                    className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationLogsPage;