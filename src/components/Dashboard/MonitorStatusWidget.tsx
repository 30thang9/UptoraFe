import React from 'react';
import { Monitor, AlertTriangle, CheckCircle, XCircle, Pause, Wrench, Clock } from 'lucide-react';
import Widget from './Widget';
import { MonitorStatus } from '../../types';

interface MonitorStatusData {
  total: number;
  up: number;
  down: number;
  degraded: number;
  paused: number;
  maintenance: number;
  pending: number;
}

interface MonitorStatusWidgetProps {
  data: MonitorStatusData;
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
  onStatusClick?: (status: MonitorStatus) => void;
}

const MonitorStatusWidget: React.FC<MonitorStatusWidgetProps> = ({
  data,
  loading = false,
  error,
  onRefresh,
  onStatusClick,
}) => {
  const statusItems = [
    {
      status: 'Up' as MonitorStatus,
      count: data.up,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CheckCircle,
      percentage: data.total > 0 ? Math.round((data.up / data.total) * 100) : 0,
    },
    {
      status: 'Down' as MonitorStatus,
      count: data.down,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      icon: XCircle,
      percentage: data.total > 0 ? Math.round((data.down / data.total) * 100) : 0,
    },
    {
      status: 'Degraded' as MonitorStatus,
      count: data.degraded,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      icon: AlertTriangle,
      percentage: data.total > 0 ? Math.round((data.degraded / data.total) * 100) : 0,
    },
    {
      status: 'Paused' as MonitorStatus,
      count: data.paused,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100',
      icon: Pause,
      percentage: data.total > 0 ? Math.round((data.paused / data.total) * 100) : 0,
    },
    {
      status: 'Maintenance' as MonitorStatus,
      count: data.maintenance,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      icon: Wrench,
      percentage: data.total > 0 ? Math.round((data.maintenance / data.total) * 100) : 0,
    },
    {
      status: 'Pending' as MonitorStatus,
      count: data.pending,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100',
      icon: Clock,
      percentage: data.total > 0 ? Math.round((data.pending / data.total) * 100) : 0,
    },
  ];

  const getOverallHealth = () => {
    if (data.total === 0) return { label: 'No Monitors', color: 'text-gray-500' };
    
    const upPercentage = (data.up / data.total) * 100;
    if (upPercentage >= 99) return { label: 'Excellent', color: 'text-green-600' };
    if (upPercentage >= 95) return { label: 'Good', color: 'text-yellow-600' };
    if (upPercentage >= 90) return { label: 'Fair', color: 'text-orange-600' };
    return { label: 'Poor', color: 'text-red-600' };
  };

  const overallHealth = getOverallHealth();

  return (
    <Widget
      title="Monitor Status"
      icon={Monitor}
      loading={loading}
      error={error}
      onRefresh={onRefresh}
    >
      <div className="space-y-4">
        {/* Overall Health */}
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">{data.total}</div>
          <div className="text-sm text-gray-500">Total Monitors</div>
          <div className={`text-sm font-medium ${overallHealth.color}`}>
            {overallHealth.label}
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="space-y-3">
          {statusItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.status}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  onStatusClick ? 'hover:bg-gray-50' : ''
                }`}
                onClick={() => onStatusClick?.(item.status)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${item.bgColor}`}>
                    <Icon className={`h-4 w-4 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.status}</div>
                    <div className="text-xs text-gray-500">{item.percentage}% of total</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-semibold ${item.color}`}>
                    {item.count}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onStatusClick?.('Down')}
              className="flex items-center justify-center px-3 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
            >
              <XCircle className="h-4 w-4 mr-1" />
              View Down
            </button>
            <button
              onClick={() => onStatusClick?.('Degraded')}
              className="flex items-center justify-center px-3 py-2 text-sm font-medium text-yellow-700 bg-yellow-50 rounded-md hover:bg-yellow-100 transition-colors"
            >
              <AlertTriangle className="h-4 w-4 mr-1" />
              View Issues
            </button>
          </div>
        </div>
      </div>
    </Widget>
  );
};

export default MonitorStatusWidget;
