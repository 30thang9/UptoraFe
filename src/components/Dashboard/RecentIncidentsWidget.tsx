import React from 'react';
import { AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import Widget from './Widget';
import TimeAgo from '../TimeAgo';
import StatusBadge from '../StatusBadge';
import { MonitorStatus } from '../../types';

interface RecentIncident {
  id: string;
  monitorName: string;
  status: MonitorStatus;
  startTime: string;
  endTime?: string;
  duration?: number;
  description?: string;
}

interface RecentIncidentsWidgetProps {
  incidents: RecentIncident[];
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
}

const RecentIncidentsWidget: React.FC<RecentIncidentsWidgetProps> = ({
  incidents,
  loading = false,
  error,
  onRefresh,
}) => {
  const getIncidentIcon = (status: MonitorStatus) => {
    switch (status) {
      case 'Down':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'Degraded':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'Up':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  return (
    <Widget
      title="Recent Incidents"
      icon={AlertTriangle}
      loading={loading}
      error={error}
      onRefresh={onRefresh}
    >
      {incidents.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="mx-auto h-12 w-12 text-green-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No recent incidents</h3>
          <p className="mt-1 text-sm text-gray-500">
            All monitors are running smoothly
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {incidents.slice(0, 5).map((incident) => (
            <div key={incident.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                {getIncidentIcon(incident.status)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {incident.monitorName}
                  </p>
                  <StatusBadge status={incident.status} size="sm" />
                </div>
                <div className="mt-1 flex items-center space-x-2 text-xs text-gray-500">
                  <span>
                    <TimeAgo date={incident.startTime} />
                  </span>
                  {incident.duration && (
                    <>
                      <span>•</span>
                      <span>{formatDuration(incident.duration)}</span>
                    </>
                  )}
                </div>
                {incident.description && (
                  <p className="mt-1 text-xs text-gray-600 truncate">
                    {incident.description}
                  </p>
                )}
              </div>
            </div>
          ))}
          
          {incidents.length > 5 && (
            <div className="pt-2 border-t border-gray-200">
              <button className="text-sm text-primary-600 hover:text-primary-500">
                View all incidents ({incidents.length})
              </button>
            </div>
          )}
        </div>
      )}
    </Widget>
  );
};

export default RecentIncidentsWidget;
