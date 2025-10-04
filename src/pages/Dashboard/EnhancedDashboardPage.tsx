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
import { MonitorStatus, type ApiResponse, type Monitor as MonitorModel } from '../../types';
import StatusChart from '../../components/Charts/StatusChart';
import UptimeChart from '../../components/Charts/UptimeChart';
import ResponseTimeChart from '../../components/Charts/ResponseTimeChart';
import { formatDate } from '../../utils/formatters';

const EnhancedDashboardPage: React.FC = () => {
  const { data: monitorsData, isLoading } = useQuery({
    queryKey: ['monitors'],
    queryFn: () => monitorService.getMonitors(1, 100),
    refetchInterval: 30000,
  });

  const monitors = (monitorsData as unknown as ApiResponse<MonitorModel[]>)?.data || [];

  // Generate mock chart data
  const generateStatusChartData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      const up = Math.floor(Math.random() * 20) + 80; // 80-100%
      const down = Math.floor(Math.random() * 5); // 0-5%
      const degraded = Math.floor(Math.random() * 10); // 0-10%
      const maintenance = Math.floor(Math.random() * 5); // 0-5%
      
      data.push({
        time: time.toISOString(),
        up,
        down,
        degraded,
        maintenance,
      });
    }
    
    return data;
  };

  const generateUptimeData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const uptime = 99.5 + Math.random() * 0.5; // 99.5-100%
      
      data.push({
        time: time.toISOString(),
        uptime,
      });
    }
    
    return data;
  };

  const generateResponseTimeData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      const responseTime = Math.floor(Math.random() * 500) + 100; // 100-600ms
      
      data.push({
        time: time.toISOString(),
        responseTime,
      });
    }
    
    return data;
  };

  const getStatusCounts = () => {
    const counts = {
      total: monitors.length,
      up: monitors.filter((m: MonitorModel) => m.currentStatus === MonitorStatus.Up).length,
      down: monitors.filter((m: MonitorModel) => m.currentStatus === MonitorStatus.Down).length,
      degraded: monitors.filter((m: MonitorModel) => m.currentStatus === MonitorStatus.Degraded).length,
      paused: monitors.filter((m: MonitorModel) => m.currentStatus === MonitorStatus.Paused).length,
      maintenance: monitors.filter((m: MonitorModel) => m.currentStatus === MonitorStatus.Maintenance).length,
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const statusCounts = getStatusCounts();
  const statusChartData = generateStatusChartData();
  const uptimeData = generateUptimeData();
  const responseTimeData = generateResponseTimeData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Enhanced Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Comprehensive monitoring overview with real-time analytics
        </p>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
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

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-gray-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Paused</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.paused}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Maintenance</dt>
                <dd className="text-lg font-medium text-gray-900">{statusCounts.maintenance}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Status Distribution Chart */}
        <div className="card">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Status Distribution (24h)
            </h3>
            <StatusChart data={statusChartData} height={300} />
          </div>
        </div>

        {/* Uptime Chart */}
        <div className="card">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Uptime Trend (30 days)
            </h3>
            <UptimeChart data={uptimeData} height={300} />
          </div>
        </div>
      </div>

      {/* Response Time Chart */}
      <div className="card">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Average Response Time (24h)
          </h3>
          <ResponseTimeChart data={responseTimeData} height={250} threshold={500} />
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
                  {monitors.slice(0, 10).map((monitor: MonitorModel) => (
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
                          ? formatDate(monitor.lastCheckAt)
                          : 'Never'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(monitor.nextCheckTime)}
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

export default EnhancedDashboardPage;
