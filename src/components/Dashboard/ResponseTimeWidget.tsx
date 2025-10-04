import React from 'react';
import { Clock, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import Widget from './Widget';

interface ResponseTimeData {
  current: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  history: Array<{
    timestamp: string;
    value: number;
  }>;
  percentiles: {
    p50: number;
    p90: number;
    p95: number;
    p99: number;
  };
}

interface ResponseTimeWidgetProps {
  data: ResponseTimeData;
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
}

const ResponseTimeWidget: React.FC<ResponseTimeWidgetProps> = ({
  data,
  loading = false,
  error,
  onRefresh,
}) => {
  const getResponseTimeColor = (value: number) => {
    if (value < 200) return 'text-green-600';
    if (value < 500) return 'text-yellow-600';
    if (value < 1000) return 'text-orange-600';
    return 'text-red-600';
  };

  const getResponseTimeLabel = (value: number) => {
    if (value < 200) return 'Excellent';
    if (value < 500) return 'Good';
    if (value < 1000) return 'Fair';
    return 'Poor';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-green-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-red-600';
      case 'down':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <Widget
      title="Response Time"
      icon={Clock}
      loading={loading}
      error={error}
      onRefresh={onRefresh}
    >
      <div className="space-y-4">
        {/* Current Response Time */}
        <div className="text-center">
          <div className={`text-3xl font-bold ${getResponseTimeColor(data.current)}`}>
            {data.current}ms
          </div>
          <div className="text-sm text-gray-500">Current Response Time</div>
          <div className={`text-sm font-medium ${getResponseTimeColor(data.current)}`}>
            {getResponseTimeLabel(data.current)}
          </div>
        </div>

        {/* Trend */}
        <div className="flex items-center justify-center space-x-2">
          {getTrendIcon(data.trend)}
          <span className={`text-sm font-medium ${getTrendColor(data.trend)}`}>
            {data.trend === 'up' ? 'Increasing' : data.trend === 'down' ? 'Decreasing' : 'Stable'}
          </span>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">{data.average}ms</div>
            <div className="text-xs text-gray-500">Average</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">{data.min}ms</div>
            <div className="text-xs text-gray-500">Minimum</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">{data.max}ms</div>
            <div className="text-xs text-gray-500">Maximum</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">{data.percentiles.p95}ms</div>
            <div className="text-xs text-gray-500">95th Percentile</div>
          </div>
        </div>

        {/* Percentiles */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Response Time Percentiles</h4>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">50th percentile:</span>
              <span className="font-medium">{data.percentiles.p50}ms</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">90th percentile:</span>
              <span className="font-medium">{data.percentiles.p90}ms</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">95th percentile:</span>
              <span className="font-medium">{data.percentiles.p95}ms</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">99th percentile:</span>
              <span className="font-medium">{data.percentiles.p99}ms</span>
            </div>
          </div>
        </div>

        {/* Performance Indicator */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Performance</span>
            <span className={`text-xs font-medium ${getResponseTimeColor(data.current)}`}>
              {getResponseTimeLabel(data.current)}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                data.current < 200 ? 'bg-green-500' :
                data.current < 500 ? 'bg-yellow-500' :
                data.current < 1000 ? 'bg-orange-500' : 'bg-red-500'
              }`}
              style={{ 
                width: `${Math.min((data.current / 1000) * 100, 100)}%` 
              }}
            />
          </div>
        </div>
      </div>
    </Widget>
  );
};

export default ResponseTimeWidget;
