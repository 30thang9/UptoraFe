import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save } from 'lucide-react';
import { monitorService } from '../../services/monitorService';
import { MonitorType, type CreateMonitorRequest } from '../../types';
import toast from 'react-hot-toast';

const CreateMonitorPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedType, setSelectedType] = useState<MonitorType>(MonitorType.Http);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateMonitorRequest>();

  const createMonitorMutation = useMutation({
    mutationFn: (data: CreateMonitorRequest) => monitorService.createMonitor(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['monitors'] });
      toast.success('Monitor created successfully!');
      navigate('/monitors');
    },
    onError: (error: unknown) => {
      toast.error(error instanceof Error ? error.message : 'Failed to create monitor');
    },
  });

  const onSubmit = (data: CreateMonitorRequest) => {
    createMonitorMutation.mutate(data);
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

  const renderTypeSpecificFields = () => {
    switch (selectedType) {
      case MonitorType.Http:
        return (
          <>
            <div>
              <label className="label">Method</label>
              <select {...register('configuration.method')} className="input">
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
              </select>
            </div>
            <div>
              <label className="label">Expected Status Code</label>
              <input
                {...register('configuration.expectedStatusCode', { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="200"
              />
            </div>
            <div>
              <label className="label">Timeout (seconds)</label>
              <input
                {...register('configuration.httpTimeout', { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="30"
              />
            </div>
            <div>
              <label className="label">Follow Redirects</label>
              <input
                {...register('configuration.followRedirects')}
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
            </div>
          </>
        );
      case MonitorType.Ping:
        return (
          <div>
            <label className="label">Timeout (seconds)</label>
            <input
              {...register('configuration.pingTimeout', { valueAsNumber: true })}
              type="number"
              className="input"
              placeholder="5"
            />
          </div>
        );
      case MonitorType.TcpPort:
        return (
          <>
            <div>
              <label className="label">Port</label>
              <input
                {...register('configuration.port', { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="80"
                required
              />
            </div>
            <div>
              <label className="label">Timeout (seconds)</label>
              <input
                {...register('configuration.tcpTimeout', { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="10"
              />
            </div>
          </>
        );
      case MonitorType.SslCertificate:
        return (
          <div>
            <label className="label">Days Before Expiry Alert</label>
            <input
              {...register('configuration.daysBeforeExpiry', { valueAsNumber: true })}
              type="number"
              className="input"
              placeholder="30"
            />
          </div>
        );
      case MonitorType.Dns:
        return (
          <>
            <div>
              <label className="label">Record Type</label>
              <select {...register('configuration.recordType')} className="input">
                <option value="A">A</option>
                <option value="AAAA">AAAA</option>
                <option value="CNAME">CNAME</option>
                <option value="MX">MX</option>
                <option value="TXT">TXT</option>
              </select>
            </div>
            <div>
              <label className="label">Expected Value</label>
              <input
                {...register('configuration.expectedValue')}
                type="text"
                className="input"
                placeholder="Expected DNS record value"
              />
            </div>
            <div>
              <label className="label">Timeout (seconds)</label>
              <input
                {...register('configuration.dnsTimeout', { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="10"
              />
            </div>
          </>
        );
      case MonitorType.Heartbeat:
        return (
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-800">
              Heartbeat monitors don't require a target. They will generate a unique token
              that you can use to send heartbeat signals to keep the monitor active.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/monitors')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Monitor</h1>
          <p className="mt-1 text-sm text-gray-500">
            Set up a new monitor to track your service
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Basic Information */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="label">Monitor Name</label>
                <input
                  {...register('name', { required: 'Monitor name is required' })}
                  type="text"
                  className="input"
                  placeholder="My Website Monitor"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-danger-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Monitor Type</label>
                <select
                  {...register('type', { required: 'Monitor type is required' })}
                  value={selectedType}
                  onChange={(e) => setSelectedType(Number(e.target.value) as MonitorType)}
                  className="input"
                >
                  {Object.entries(MonitorType)
                    .filter(([, value]) => typeof value === 'number')
                    .map(([key, value]) => (
                      <option key={key} value={value}>
                        {getTypeLabel(value as MonitorType)}
                      </option>
                    ))}
                </select>
              </div>

              {selectedType !== MonitorType.Heartbeat && (
                <div>
                  <label className="label">Target</label>
                  <input
                    {...register('target', { 
                      required: selectedType !== MonitorType.Heartbeat ? 'Target is required' : undefined 
                    })}
                    type="text"
                    className="input"
                    placeholder={
                      selectedType === MonitorType.Http ? 'https://example.com' :
                      selectedType === MonitorType.Ping ? 'example.com' :
                      selectedType === MonitorType.TcpPort ? 'example.com' :
                      selectedType === MonitorType.SslCertificate ? 'example.com' :
                      selectedType === MonitorType.Dns ? 'example.com' :
                      'Target URL or hostname'
                    }
                  />
                  {errors.target && (
                    <p className="mt-1 text-sm text-danger-600">{errors.target.message}</p>
                  )}
                </div>
              )}

              <div>
                <label className="label">Check Interval (seconds)</label>
                <select {...register('intervalSeconds', { required: 'Interval is required' })} className="input">
                  <option value="60">1 minute</option>
                  <option value="300">5 minutes</option>
                  <option value="600">10 minutes</option>
                  <option value="1800">30 minutes</option>
                  <option value="3600">1 hour</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  {...register('isActive')}
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Start monitoring immediately
                </label>
              </div>
            </div>
          </div>

          {/* Type-specific Configuration */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {getTypeLabel(selectedType)} Configuration
            </h3>
            <div className="space-y-4">
              {renderTypeSpecificFields()}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/monitors')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createMonitorMutation.isPending}
            className="btn btn-primary flex items-center"
          >
            {createMonitorMutation.isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Monitor
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateMonitorPage;
