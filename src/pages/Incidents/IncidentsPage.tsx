import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle,
  Search
} from 'lucide-react';
// import { incidentService } from '../../services/incidentService';
import { MonitorStatus, type ApiResponse, type Incident } from '../../types';
import { format } from 'date-fns';

const IncidentsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<MonitorStatus | 'all'>('all');

  const { data: incidentsData, isLoading } = useQuery({
    queryKey: ['incidents'],
    queryFn: () => Promise.resolve({ data: [] }), // Mock data for now
    refetchInterval: 30000,
  });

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
        return <CheckCircle className="h-4 w-4" />;
      case MonitorStatus.Down:
        return <XCircle className="h-4 w-4" />;
      case MonitorStatus.Degraded:
        return <AlertTriangle className="h-4 w-4" />;
      case MonitorStatus.Paused:
        return <Clock className="h-4 w-4" />;
      case MonitorStatus.Maintenance:
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatDuration = (startTime: Date, endTime?: Date) => {
    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : new Date();
    const duration = end.getTime() - start.getTime();
    
    const days = Math.floor(duration / (1000 * 60 * 60 * 24));
    const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const incidents = (incidentsData as unknown as ApiResponse<Incident[]>)?.data || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Incidents</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track and manage service incidents
        </p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search incidents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="sm:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as MonitorStatus | 'all')}
              className="input"
            >
              <option value="all">All Status</option>
              <option value={MonitorStatus.Down}>Down</option>
              <option value={MonitorStatus.Degraded}>Degraded</option>
              <option value={MonitorStatus.Up}>Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Incidents List */}
      {incidents.length === 0 ? (
        <div className="card text-center py-12">
          <AlertTriangle className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No incidents</h3>
          <p className="mt-1 text-sm text-gray-500">
            No incidents have been reported yet.
          </p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
                  {incidents.map((incident: Incident) => (
              <li key={incident.id}>
                <div className="px-4 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        {getStatusIcon(incident.triggeringStatus)}
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <p className="text-sm font-medium text-gray-900">
                            {incident.monitor?.name || 'Unknown Monitor'}
                          </p>
                          <span
                            className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                              incident.triggeringStatus
                            )}`}
                          >
                            {incident.triggeringStatus}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>
                            Started {format(new Date(incident.startTime), 'MMM d, yyyy HH:mm')}
                          </span>
                          {incident.endTime && (
                            <>
                              <span className="mx-2">•</span>
                              <span>
                                Duration: {formatDuration(incident.startTime, incident.endTime)}
                              </span>
                            </>
                          )}
                        </div>
                        {incident.rootCause && (
                          <div className="mt-2 text-sm text-gray-600">
                            <strong>Root Cause:</strong> {incident.rootCause}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center">
                      {incident.endTime ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-success-800 bg-success-100">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Resolved
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-danger-800 bg-danger-100">
                          <XCircle className="h-3 w-3 mr-1" />
                          Ongoing
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default IncidentsPage;
