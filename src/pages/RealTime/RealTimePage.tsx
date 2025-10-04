import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Activity, 
  RefreshCw,
  Settings,
  Grid,
  List,
  Search
} from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';
import RealTimeMonitor from '../../components/RealTimeMonitor';
import EmptyState from '../../components/EmptyState';
import { monitorService } from '../../services/monitorService';
import { MonitorStatus } from '../../types';

const RealTimePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [statusFilter, setStatusFilter] = useState<MonitorStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonitors, setSelectedMonitors] = useState<string[]>([]);

  const { data: monitorsData, isLoading, refetch } = useQuery({
    queryKey: ['monitors'],
    queryFn: () => monitorService.getMonitors(1, 100),
    refetchInterval: 30000,
  });

  const breadcrumbItems = [
    { label: 'Real-Time Monitoring', current: true },
  ];

  const monitors = (monitorsData as { data: Array<{ id: string; name: string; status: MonitorStatus }> })?.data || [];

  const filteredMonitors = monitors.filter(monitor => {
    const matchesStatus = statusFilter === 'all' || monitor.status === statusFilter;
    const matchesSearch = monitor.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (monitorId: string, status: MonitorStatus) => {
    // Update the monitor status in real-time
    console.log(`Monitor ${monitorId} status changed to ${status}`);
  };

  // const handleSelectMonitor = (monitorId: string) => {
  //   setSelectedMonitors(prev => 
  //     prev.includes(monitorId) 
  //       ? prev.filter(id => id !== monitorId)
  //       : [...prev, monitorId]
  //   );
  // };

  const handleSelectAll = () => {
    if (selectedMonitors.length === filteredMonitors.length) {
      setSelectedMonitors([]);
    } else {
      setSelectedMonitors(filteredMonitors.map(m => m.id));
    }
  };

  const getStatusCounts = () => {
    const counts = {
      total: monitors.length,
      up: monitors.filter(m => m.status === 'Up').length,
      down: monitors.filter(m => m.status === 'Down').length,
      degraded: monitors.filter(m => m.status === 'Degraded').length,
      paused: monitors.filter(m => m.status === 'Paused').length,
      maintenance: monitors.filter(m => m.status === 'Maintenance').length,
    };
    return counts;
  };

  const statusCounts = getStatusCounts();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Real-Time Monitoring
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Live monitoring dashboard with real-time updates
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <button
            onClick={() => refetch()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh All
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total</dt>
                  <dd className="text-lg font-medium text-gray-900">{statusCounts.total}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Up</dt>
                  <dd className="text-lg font-medium text-green-600">{statusCounts.up}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 bg-red-100 rounded-full flex items-center justify-center">
                  <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Down</dt>
                  <dd className="text-lg font-medium text-red-600">{statusCounts.down}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Degraded</dt>
                  <dd className="text-lg font-medium text-yellow-600">{statusCounts.degraded}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 bg-gray-100 rounded-full flex items-center justify-center">
                  <div className="h-2 w-2 bg-gray-500 rounded-full"></div>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Paused</dt>
                  <dd className="text-lg font-medium text-gray-600">{statusCounts.paused}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Maintenance</dt>
                  <dd className="text-lg font-medium text-blue-600">{statusCounts.maintenance}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search monitors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as MonitorStatus | 'all')}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">All Statuses</option>
              <option value="Up">Up</option>
              <option value="Down">Down</option>
              <option value="Degraded">Degraded</option>
              <option value="Paused">Paused</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSelectAll}
              className="text-sm text-primary-600 hover:text-primary-500"
            >
              {selectedMonitors.length === filteredMonitors.length ? 'Deselect All' : 'Select All'}
            </button>
            
            <div className="flex border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Monitors */}
      {filteredMonitors.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No monitors found"
          description="No monitors match your current filters."
        />
      ) : (
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3'
            : 'space-y-4'
        }>
          {filteredMonitors.map((monitor) => (
            <RealTimeMonitor
              key={monitor.id}
              monitorId={monitor.id}
              onStatusChange={(status) => handleStatusChange(monitor.id, status)}
              className={selectedMonitors.includes(monitor.id) ? 'ring-2 ring-primary-500' : ''}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RealTimePage;
