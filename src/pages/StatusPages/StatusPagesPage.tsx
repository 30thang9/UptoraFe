import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Plus, 
  Eye, 
  Settings, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Clock
} from 'lucide-react';
import { MonitorStatus } from '../../types';

const StatusPagesPage: React.FC = () => {
  // Mock data - in real app this would come from API
  const statusPages = [
    {
      id: '1',
      name: 'Main Status Page',
      description: 'Public status page for all services',
      isPublic: true,
      customDomain: 'status.uptora.com',
      monitors: [
        { id: '1', name: 'API Server', status: MonitorStatus.Up },
        { id: '2', name: 'Database', status: MonitorStatus.Up },
        { id: '3', name: 'CDN', status: MonitorStatus.Degraded },
      ],
    },
    {
      id: '2',
      name: 'Internal Services',
      description: 'Internal monitoring dashboard',
      isPublic: false,
      monitors: [
        { id: '4', name: 'Auth Service', status: MonitorStatus.Up },
        { id: '5', name: 'Notification Service', status: MonitorStatus.Down },
      ],
    },
  ];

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Status Pages</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage public status pages
          </p>
        </div>
        <Link
          to="/status-pages/new"
          className="btn btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Status Page
        </Link>
      </div>

      {/* Status Pages Grid */}
      {statusPages.length === 0 ? (
        <div className="card text-center py-12">
          <Globe className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No status pages</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating a new status page.
          </p>
          <div className="mt-6">
            <Link
              to="/status-pages/new"
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Status Page
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {statusPages.map((statusPage) => (
            <div key={statusPage.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Globe className="h-6 w-6 text-primary-600" />
                  <h3 className="ml-2 text-lg font-medium text-gray-900">
                    {statusPage.name}
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Settings className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">
                {statusPage.description}
              </p>
              
              {statusPage.customDomain && (
                <div className="mb-4">
                  <span className="text-xs font-medium text-gray-500">Domain:</span>
                  <span className="ml-1 text-sm text-gray-900">{statusPage.customDomain}</span>
                </div>
              )}
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Monitors</span>
                  <span className="text-sm text-gray-500">{statusPage.monitors.length}</span>
                </div>
                <div className="space-y-2">
                  {statusPage.monitors.slice(0, 3).map((monitor) => (
                    <div key={monitor.id} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{monitor.name}</span>
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          monitor.status
                        )}`}
                      >
                        {getStatusIcon(monitor.status)}
                        <span className="ml-1">{monitor.status}</span>
                      </span>
                    </div>
                  ))}
                  {statusPage.monitors.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{statusPage.monitors.length - 3} more monitors
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    statusPage.isPublic
                      ? 'text-success-800 bg-success-100'
                      : 'text-gray-800 bg-gray-100'
                  }`}
                >
                  {statusPage.isPublic ? 'Public' : 'Private'}
                </span>
                <div className="flex space-x-2">
                  <button className="btn btn-secondary text-xs">
                    View
                  </button>
                  <button className="btn btn-primary text-xs">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusPagesPage;
