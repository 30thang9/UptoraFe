import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Clock, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity
} from 'lucide-react';
import StatsCard from '../../components/StatsCard';
import StatusChart from '../../components/Charts/StatusChart';
import UptimeChart from '../../components/Charts/UptimeChart';
import ResponseTimeChart from '../../components/Charts/ResponseTimeChart';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';

const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d');

  // Mock data - in real app this would come from API
  const { data: analyticsData, isLoading } = useQuery({
    queryKey: ['analytics', timeRange],
    queryFn: () => Promise.resolve({
      totalMonitors: 12,
      uptime: 99.9,
      avgResponseTime: 245,
      incidents: 3,
      monitorsUp: 11,
      monitorsDown: 1,
      monitorsDegraded: 0,
      statusHistory: [
        { time: '2024-01-01T00:00:00Z', up: 11, down: 1, degraded: 0 },
        { time: '2024-01-01T01:00:00Z', up: 12, down: 0, degraded: 0 },
        { time: '2024-01-01T02:00:00Z', up: 11, down: 1, degraded: 0 },
        { time: '2024-01-01T03:00:00Z', up: 12, down: 0, degraded: 0 },
        { time: '2024-01-01T04:00:00Z', up: 11, down: 1, degraded: 0 },
        { time: '2024-01-01T05:00:00Z', up: 12, down: 0, degraded: 0 },
        { time: '2024-01-01T06:00:00Z', up: 11, down: 1, degraded: 0 },
      ],
      responseTimeHistory: [
        { time: '2024-01-01T00:00:00Z', avgResponseTime: 250 },
        { time: '2024-01-01T01:00:00Z', avgResponseTime: 240 },
        { time: '2024-01-01T02:00:00Z', avgResponseTime: 260 },
        { time: '2024-01-01T03:00:00Z', avgResponseTime: 230 },
        { time: '2024-01-01T04:00:00Z', avgResponseTime: 270 },
        { time: '2024-01-01T05:00:00Z', avgResponseTime: 220 },
        { time: '2024-01-01T06:00:00Z', avgResponseTime: 280 },
      ],
    }),
    refetchInterval: 30000,
  });

  const breadcrumbItems = [
    { label: 'Analytics', current: true },
  ];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const data = analyticsData as {
    totalMonitors: number;
    uptime: number;
    avgResponseTime: number;
    incidents: number;
    monitorsUp: number;
    monitorsDown: number;
    monitorsDegraded: number;
    statusHistory: Array<{ time: string; up: number; down: number; degraded: number }>;
    responseTimeHistory: Array<{ time: string; avgResponseTime: number }>;
  };

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor performance and uptime analytics
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as '24h' | '7d' | '30d' | '90d')}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Monitors"
          value={data.totalMonitors}
          icon={Activity}
          change={{ value: 2, type: 'increase' }}
        />
        <StatsCard
          title="Uptime"
          value={`${data.uptime}%`}
          icon={CheckCircle}
          iconColor="text-green-600"
          change={{ value: 0.1, type: 'increase' }}
        />
        <StatsCard
          title="Avg Response Time"
          value={`${data.avgResponseTime}ms`}
          icon={Clock}
          iconColor="text-blue-600"
          change={{ value: -5, type: 'decrease' }}
        />
        <StatsCard
          title="Incidents"
          value={data.incidents}
          icon={AlertTriangle}
          iconColor="text-red-600"
          change={{ value: -1, type: 'decrease' }}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Monitor Status Distribution</h3>
          <StatusChart data={data.statusHistory} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Uptime Trend</h3>
          <UptimeChart data={data.statusHistory} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow lg:col-span-2">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Response Time Trend</h3>
          <ResponseTimeChart data={data.responseTimeHistory} />
        </div>
      </div>

      {/* Monitor Status Summary */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Monitor Status Summary</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-green-100 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="mt-2">
                <p className="text-2xl font-semibold text-gray-900">{data.monitorsUp}</p>
                <p className="text-sm text-gray-500">Monitors Up</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="mt-2">
                <p className="text-2xl font-semibold text-gray-900">{data.monitorsDown}</p>
                <p className="text-sm text-gray-500">Monitors Down</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-yellow-100 rounded-full">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="mt-2">
                <p className="text-2xl font-semibold text-gray-900">{data.monitorsDegraded}</p>
                <p className="text-sm text-gray-500">Monitors Degraded</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
