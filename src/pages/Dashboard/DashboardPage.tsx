import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Monitor, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Activity
} from 'lucide-react';
import { monitorService } from '../../services/monitorService';
import { MonitorStatus } from '../../types';

const DashboardPage: React.FC = () => {
  const { data: monitorsData, isLoading } = useQuery({
    queryKey: ['monitors'],
    queryFn: () => monitorService.getMonitors(1, 100),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const monitors = (monitorsData as { data: Array<{ id: string; name: string; status: MonitorStatus; lastCheckAt: string }> })?.data || [];

  const getStatusCounts = () => {
    const counts = {
      total: monitors.length,
      up: monitors.filter(m => m.currentStatus === MonitorStatus.Up).length,
      down: monitors.filter(m => m.currentStatus === MonitorStatus.Down).length,
      degraded: monitors.filter(m => m.currentStatus === MonitorStatus.Degraded).length,
      paused: monitors.filter(m => m.currentStatus === MonitorStatus.Paused).length,
      maintenance: monitors.filter(m => m.currentStatus === MonitorStatus.Maintenance).length,
    };
    return counts;
  };

  const getStatusColor = (status: MonitorStatus) => {
    switch (status) {
      case MonitorStatus.Up:
        return 'text-success-600 bg-success-100';
      case MonitorStatus.Down:
        return 'text-danger-600 bg-danger-100';
      case MonitorStatus.Degraded:
        return 'text-warning-600 bg-warning-100';
      case MonitorStatus.Paused:
        return 'text-gray-600 bg-gray-100';
      case MonitorStatus.Maintenance:
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: MonitorStatus) => {
    switch (status) {
      case MonitorStatus.Up:
        return <CheckCircle className="h-5 w-5" />;
      case MonitorStatus.Down:
        return <XCircle className="h-5 w-5" />;
      case MonitorStatus.Degraded:
        return <AlertTriangle className="h-5 w-5" />;
      case MonitorStatus.Paused:
        return <Clock className="h-5 w-5" />;
      case MonitorStatus.Maintenance:
        return <Activity className="h-5 w-5" />;
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  const statusCounts = getStatusCounts();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor your services and track their status in real-time
        </p>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Monitor className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Total Monitors</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.total}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-success-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Up</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.up}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <XCircle className="h-8 w-8 text-danger-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Down</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.down}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-warning-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Degraded</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.degraded}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Monitors */}
      <div className="card">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Monitors
          </h3>
          {monitors.length === 0 ? (
            <div className="text-center py-12">
              <Monitor className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No monitors</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by creating a new monitor.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Check
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Next Check
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {monitors.slice(0, 10).map((monitor) => (
                    <tr key={monitor.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {monitor.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {monitor.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            monitor.currentStatus
                          )}`}
                        >
                          {getStatusIcon(monitor.currentStatus)}
                          <span className="ml-1">{monitor.currentStatus}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {monitor.lastCheckAt
                          ? new Date(monitor.lastCheckAt).toLocaleString()
                          : 'Never'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(monitor.nextCheckTime).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
