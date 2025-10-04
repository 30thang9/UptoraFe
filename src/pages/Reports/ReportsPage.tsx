import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  FileText, 
  BarChart3,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import DataTable from '../../components/DataTable';

interface Report {
  id: string;
  name: string;
  type: 'uptime' | 'incident' | 'performance' | 'custom';
  period: string;
  createdAt: string;
  status: 'generating' | 'ready' | 'failed';
  size?: string;
}

const ReportsPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');

  const { data: reportsData, isLoading } = useQuery({
    queryKey: ['reports', selectedType, selectedPeriod],
    queryFn: () => Promise.resolve({
      data: [
        {
          id: '1',
          name: 'Monthly Uptime Report',
          type: 'uptime',
          period: '2024-01',
          createdAt: '2024-01-31T23:59:59Z',
          status: 'ready',
          size: '2.3 MB',
        },
        {
          id: '2',
          name: 'Incident Analysis Report',
          type: 'incident',
          period: '2024-01',
          createdAt: '2024-01-30T15:30:00Z',
          status: 'ready',
          size: '1.8 MB',
        },
        {
          id: '3',
          name: 'Performance Report',
          type: 'performance',
          period: '2024-01',
          createdAt: '2024-01-29T10:15:00Z',
          status: 'ready',
          size: '3.1 MB',
        },
        {
          id: '4',
          name: 'Custom Report - Q1 2024',
          type: 'custom',
          period: '2024-Q1',
          createdAt: '2024-01-28T14:20:00Z',
          status: 'generating',
        },
        {
          id: '5',
          name: 'Weekly Summary',
          type: 'uptime',
          period: '2024-W04',
          createdAt: '2024-01-27T09:45:00Z',
          status: 'failed',
        },
      ],
    }),
    refetchInterval: 30000,
  });

  const breadcrumbItems = [
    { label: 'Reports', current: true },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'uptime':
        return <TrendingUp className="h-4 w-4" />;
      case 'incident':
        return <AlertTriangle className="h-4 w-4" />;
      case 'performance':
        return <BarChart3 className="h-4 w-4" />;
      case 'custom':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      ready: { label: 'Ready', className: 'bg-green-100 text-green-800' },
      generating: { label: 'Generating', className: 'bg-yellow-100 text-yellow-800' },
      failed: { label: 'Failed', className: 'bg-red-100 text-red-800' },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.ready;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const columns = [
    {
      key: 'name' as keyof Report,
      label: 'Report Name',
      sortable: true,
      render: (value: string, item: Report) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-8 w-8">
            <div className="h-8 w-8 rounded-md bg-gray-100 flex items-center justify-center">
              {getTypeIcon(item.type)}
            </div>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{item.period}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'type' as keyof Report,
      label: 'Type',
      sortable: true,
      render: (value: string) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
    {
      key: 'status' as keyof Report,
      label: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: 'size' as keyof Report,
      label: 'Size',
      sortable: true,
      render: (value: string) => value || '-',
    },
    {
      key: 'createdAt' as keyof Report,
      label: 'Created',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  const handleDownload = (reportId: string) => {
    // TODO: Implement download functionality
    console.log('Downloading report:', reportId);
  };

  const handleGenerateReport = () => {
    // TODO: Implement report generation
    console.log('Generating new report');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const reports = (reportsData as { data: Report[] })?.data || [];

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Reports
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Generate and download monitoring reports
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <button
            onClick={handleGenerateReport}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Report Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="all">All Types</option>
              <option value="uptime">Uptime</option>
              <option value="incident">Incident</option>
              <option value="performance">Performance</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="all">All Periods</option>
              <option value="2024-01">January 2024</option>
              <option value="2024-Q1">Q1 2024</option>
              <option value="2024-W04">Week 4 2024</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      {reports.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No reports found"
          description="Generate your first report to get started with monitoring analytics."
          action={{
            label: 'Generate Report',
            onClick: handleGenerateReport,
          }}
        />
      ) : (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Generated Reports</h3>
          </div>
          <DataTable
            data={reports}
            columns={columns}
            onRowClick={(report) => {
              if (report.status === 'ready') {
                handleDownload(report.id);
              }
            }}
            emptyMessage="No reports available"
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Uptime Report</h3>
              <p className="text-sm text-gray-500">Generate uptime and availability reports</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Incident Report</h3>
              <p className="text-sm text-gray-500">Analyze incidents and downtime</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Performance Report</h3>
              <p className="text-sm text-gray-500">Monitor response times and performance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
