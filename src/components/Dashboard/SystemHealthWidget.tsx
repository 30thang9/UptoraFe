import React from 'react';
import { Activity, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import Widget from './Widget';
import ProgressBar from '../ProgressBar';

interface SystemHealthData {
  overallUptime: number;
  avgResponseTime: number;
  responseTimeTrend: 'up' | 'down' | 'stable';
  totalMonitors: number;
  monitorsUp: number;
  monitorsDown: number;
  monitorsDegraded: number;
  lastIncident?: string;
}

interface SystemHealthWidgetProps {
  data: SystemHealthData;
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
}

const SystemHealthWidget: React.FC<SystemHealthWidgetProps> = ({
  data,
  loading = false,
  error,
  onRefresh,
}) => {
  const getHealthStatus = (uptime: number) => {
    if (uptime >= 99.9) return { label: 'Excellent', color: 'text-green-600' };
    if (uptime >= 99.0) return { label: 'Good', color: 'text-yellow-600' };
    if (uptime >= 95.0) return { label: 'Fair', color: 'text-orange-600' };
    return { label: 'Poor', color: 'text-red-600' };
  };

  const getResponseTimeColor = (avgResponseTime: number) => {
    if (avgResponseTime < 200) return 'text-green-600';
    if (avgResponseTime < 500) return 'text-yellow-600';
    if (avgResponseTime < 1000) return 'text-orange-600';
    return 'text-red-600';
  };

  const healthStatus = getHealthStatus(data.overallUptime);

  return (
    <Widget
      title="System Health"
      icon={Activity}
      loading={loading}
      error={error}
      onRefresh={onRefresh}
    >
      <div className="space-y-6">
        {/* Overall Uptime */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Uptime</span>
            <span className={`text-sm font-semibold ${healthStatus.color}`}>
              {data.overallUptime.toFixed(2)}%
            </span>
          </div>
          <ProgressBar
            value={data.overallUptime}
            max={100}
            color="primary"
            showLabel={false}
          />
          <div className="mt-1 text-xs text-gray-500">
            Status: <span className={healthStatus.color}>{healthStatus.label}</span>
          </div>
        </div>

        {/* Average Response Time */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Avg Response Time</span>
            <div className="flex items-center space-x-1">
              <span className={`text-sm font-semibold ${getResponseTimeColor(data.avgResponseTime)}`}>
                {data.avgResponseTime}ms
              </span>
              {data.responseTimeTrend === 'up' && (
                <TrendingUp className="h-4 w-4 text-red-500" />
              )}
              {data.responseTimeTrend === 'down' && (
                <TrendingDown className="h-4 w-4 text-green-500" />
              )}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${
                data.avgResponseTime < 200 ? 'bg-green-500' :
                data.avgResponseTime < 500 ? 'bg-yellow-500' :
                data.avgResponseTime < 1000 ? 'bg-orange-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min((data.avgResponseTime / 1000) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Monitor Status Summary */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Monitor Status</h4>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{data.monitorsUp}</div>
              <div className="text-xs text-gray-500">Up</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{data.monitorsDown}</div>
              <div className="text-xs text-gray-500">Down</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{data.monitorsDegraded}</div>
              <div className="text-xs text-gray-500">Degraded</div>
            </div>
          </div>
        </div>

        {/* Last Incident */}
        {data.lastIncident && (
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-sm font-medium text-gray-900">Last Incident</p>
                <p className="text-xs text-gray-500">{data.lastIncident}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Widget>
  );
};

export default SystemHealthWidget;
