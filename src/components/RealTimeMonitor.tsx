import React, { useState } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { 
  Activity, 
  Wifi, 
  WifiOff, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  RefreshCw
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import TimeAgo from './TimeAgo';
import { MonitorStatus } from '../types';

interface RealTimeMonitorData {
  monitorId: string;
  name: string;
  status: MonitorStatus;
  responseTime: number;
  lastCheck: string;
  uptime: number;
  incidents: number;
}

interface RealTimeMonitorProps {
  monitorId: string;
  onStatusChange?: (status: MonitorStatus) => void;
  className?: string;
}

const RealTimeMonitor: React.FC<RealTimeMonitorProps> = ({
  monitorId,
  onStatusChange,
  className = '',
}) => {
  const [monitorData, setMonitorData] = useState<RealTimeMonitorData | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const { isConnected, isConnecting, error, sendMessage } = useWebSocket({
    url: `ws://localhost:5082/ws/monitor/${monitorId}`,
    onMessage: (message) => {
      if (message.type === 'monitor_update') {
        const data = message.data as RealTimeMonitorData;
        setMonitorData(data);
        onStatusChange?.(data.status);
      }
    },
    onError: (error) => {
      console.error('WebSocket error:', error);
    },
  });

  const handleRefresh = () => {
    sendMessage({ type: 'refresh_monitor', monitorId });
  };

  const getStatusIcon = (status: MonitorStatus) => {
    switch (status) {
      case 'Up':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'Down':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'Degraded':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'Paused':
        return <Clock className="h-5 w-5 text-gray-500" />;
      case 'Maintenance':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getResponseTimeColor = (responseTime: number) => {
    if (responseTime < 200) return 'text-green-600';
    if (responseTime < 500) return 'text-yellow-600';
    if (responseTime < 1000) return 'text-orange-600';
    return 'text-red-600';
  };

  if (error) {
    return (
      <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
        <div className="flex items-center space-x-2 text-red-600">
          <WifiOff className="h-5 w-5" />
          <span className="text-sm font-medium">Connection Error</span>
        </div>
        <p className="mt-1 text-sm text-gray-500">{error}</p>
      </div>
    );
  }

  if (!monitorData) {
    return (
      <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
        <div className="flex items-center space-x-2 text-gray-500">
          {isConnecting ? (
            <RefreshCw className="h-5 w-5 animate-spin" />
          ) : (
            <Activity className="h-5 w-5" />
          )}
          <span className="text-sm font-medium">
            {isConnecting ? 'Connecting...' : 'No data available'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-500" />
              )}
              {getStatusIcon(monitorData.status)}
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">{monitorData.name}</h3>
              <div className="flex items-center space-x-2">
                <StatusBadge status={monitorData.status} size="sm" />
                <span className="text-sm text-gray-500">
                  <TimeAgo date={monitorData.lastCheck} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRefresh}
              disabled={!isConnected}
              className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <Activity className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Basic Stats */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${getResponseTimeColor(monitorData.responseTime)}`}>
              {monitorData.responseTime}ms
            </div>
            <div className="text-xs text-gray-500">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {monitorData.uptime.toFixed(2)}%
            </div>
            <div className="text-xs text-gray-500">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {monitorData.incidents}
            </div>
            <div className="text-xs text-gray-500">Incidents</div>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Monitor ID:</span>
              <span className="font-mono text-gray-900">{monitorData.monitorId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Last Check:</span>
              <span className="text-gray-900">
                {new Date(monitorData.lastCheck).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Connection Status:</span>
              <span className={`flex items-center space-x-1 ${
                isConnected ? 'text-green-600' : 'text-red-600'
              }`}>
                {isConnected ? (
                  <>
                    <Wifi className="h-3 w-3" />
                    <span>Connected</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3 w-3" />
                    <span>Disconnected</span>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeMonitor;
