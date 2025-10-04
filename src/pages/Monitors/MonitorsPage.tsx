
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Monitor, 
  Plus, 
  Play, 
  Pause, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Activity,
  MoreVertical
} from 'lucide-react';
import { monitorService } from '../../services/monitorService';
import { MonitorStatus, MonitorType, type ApiResponse, type Monitor as MonitorModel } from '../../types';
import toast from 'react-hot-toast';

const MonitorsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data: monitorsData, isLoading } = useQuery({
    queryKey: ['monitors', page],
    queryFn: () => monitorService.getMonitors(page, 10),
    refetchInterval: 30000,
  });

  const pauseMonitorMutation = useMutation({
    mutationFn: (monitorId: string) => monitorService.pauseMonitor(monitorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['monitors'] });
      toast.success('Monitor paused successfully');
    },
    onError: (error: unknown) => {
      toast.error(error instanceof Error ? error.message : 'Failed to pause monitor');
    },
  });

  const resumeMonitorMutation = useMutation({
    mutationFn: (monitorId: string) => monitorService.resumeMonitor(monitorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['monitors'] });
      toast.success('Monitor resumed successfully');
    },
    onError: (error: unknown) => {
      toast.error(error instanceof Error ? error.message : 'Failed to resume monitor');
    },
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
        return <Pause className="h-4 w-4" />;
      case MonitorStatus.Maintenance:
        return <Activity className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: MonitorType) => {
    switch (type) {
      case MonitorType.Http:
        return 'HTTP';
      case MonitorType.Ping:
        return 'Ping';
      case MonitorType.TcpPort:
        return 'TCP Port';
      case MonitorType.SslCertificate:
        return 'SSL Certificate';
      case MonitorType.Heartbeat:
        return 'Heartbeat';
      case MonitorType.Dns:
        return 'DNS';
      default:
        return 'Unknown';
    }
  };

  const handlePauseResume = (monitor: { id: string; currentStatus: MonitorStatus }) => {
    if (monitor.currentStatus === MonitorStatus.Paused) {
      resumeMonitorMutation.mutate(monitor.id);
    } else {
      pauseMonitorMutation.mutate(monitor.id);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const monitors = (monitorsData as unknown as ApiResponse<MonitorModel[]>)?.data || [];
  const totalPages = (monitorsData as unknown as ApiResponse<MonitorModel[]>)?.totalPages || 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Monitors</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your services
          </p>
        </div>
        <Link
          to="/monitors/new"
          className="btn btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Monitor
        </Link>
      </div>

      {/* Monitors List */}
      {monitors.length === 0 ? (
        <div className="card text-center py-12">
          <Monitor className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No monitors</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating a new monitor.
          </p>
          <div className="mt-6">
            <Link
              to="/monitors/new"
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Monitor
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {monitors.map((monitor: MonitorModel) => (
              <li key={monitor.id}>
                <div className="px-4 py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Monitor className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-gray-900">
                          {monitor.name}
                        </p>
                        <span
                          className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            monitor.currentStatus
                          )}`}
                        >
                          {getStatusIcon(monitor.currentStatus)}
                          <span className="ml-1">{monitor.currentStatus}</span>
                        </span>
                      </div>
                      <div className="mt-1 flex items-center text-sm text-gray-500">
                        <span>{getTypeLabel(monitor.type)}</span>
                        {monitor.target && (
                          <>
                            <span className="mx-2">•</span>
                            <span>{monitor.target}</span>
                          </>
                        )}
                        <span className="mx-2">•</span>
                        <span>Every {monitor.intervalSeconds}s</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handlePauseResume(monitor)}
                      className={`btn ${
                        monitor.currentStatus === MonitorStatus.Paused
                          ? 'btn-success'
                          : 'btn-secondary'
                      }`}
                      disabled={pauseMonitorMutation.isPending || resumeMonitorMutation.isPending}
                    >
                      {monitor.currentStatus === MonitorStatus.Paused ? (
                        <Play className="h-4 w-4" />
                      ) : (
                        <Pause className="h-4 w-4" />
                      )}
                    </button>
                    <button className="btn btn-secondary">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing page <span className="font-medium">{page}</span> of{' '}
                <span className="font-medium">{totalPages}</span>
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MonitorsPage;
