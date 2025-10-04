import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save, Monitor, X } from 'lucide-react';
import { monitorService } from '../../services/monitorService';
import { type Monitor as MonitorModel, MonitorStatus, type ApiResponse } from '../../types';
import toast from 'react-hot-toast';

interface StatusPageFormData {
  name: string;
  description: string;
  isPublic: boolean;
  customDomain: string;
  monitorIds: string[];
}

const CreateStatusPagePage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedMonitors, setSelectedMonitors] = useState<MonitorModel[]>([]);

  const { data: monitorsData } = useQuery({
    queryKey: ['monitors'],
    queryFn: () => monitorService.getMonitors(1, 100),
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<StatusPageFormData>({
    defaultValues: {
      isPublic: true,
      monitorIds: [],
    },
  });

  const createStatusPageMutation = useMutation({
    mutationFn: (data: StatusPageFormData) => {
      // TODO: Implement API call to create status page
      return Promise.resolve({ id: '1', ...data });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['status-pages'] });
      toast.success('Status page created successfully!');
      navigate('/status-pages');
    },
    onError: (error: unknown) => {
      toast.error(error instanceof Error ? error.message : 'Failed to create status page');
    },
  });

  const onSubmit = (data: StatusPageFormData) => {
    createStatusPageMutation.mutate(data);
  };

  const monitors = (monitorsData as unknown as ApiResponse<MonitorModel[]>)?.data || [];

  const handleMonitorToggle = (monitor: MonitorModel) => {
    const isSelected = selectedMonitors.some(m => m.id === monitor.id);
    
    if (isSelected) {
      const updated = selectedMonitors.filter(m => m.id !== monitor.id);
      setSelectedMonitors(updated);
      setValue('monitorIds', updated.map(m => m.id));
    } else {
      const updated = [...selectedMonitors, monitor];
      setSelectedMonitors(updated);
      setValue('monitorIds', updated.map(m => m.id));
    }
  };

  const removeMonitor = (monitorId: string) => {
    const updated = selectedMonitors.filter(m => m.id !== monitorId);
    setSelectedMonitors(updated);
    setValue('monitorIds', updated.map(m => m.id));
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/status-pages')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Status Page</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create a new public status page for your services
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
                <label className="label">Status Page Name</label>
                <input
                  {...register('name', { required: 'Status page name is required' })}
                  type="text"
                  className="input"
                  placeholder="Main Status Page"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-danger-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="label">Description</label>
                <textarea
                  {...register('description')}
                  className="input"
                  rows={3}
                  placeholder="Public status page for all our services"
                />
              </div>

              <div>
                <label className="label">Custom Domain (Optional)</label>
                <input
                  {...register('customDomain')}
                  type="text"
                  className="input"
                  placeholder="status.example.com"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Leave empty to use the default domain
                </p>
              </div>

              <div className="flex items-center">
                <input
                  {...register('isPublic')}
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Make this status page public
                </label>
              </div>
            </div>
          </div>

          {/* Selected Monitors */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Selected Monitors</h3>
            {selectedMonitors.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Monitor className="mx-auto h-12 w-12 text-gray-300" />
                <p className="mt-2 text-sm">No monitors selected</p>
                <p className="text-xs">Add monitors from the list below</p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedMonitors.map((monitor) => (
                  <div key={monitor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Monitor className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{monitor.name}</span>
                      <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(monitor.currentStatus)}`}>
                        {monitor.currentStatus}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMonitor(monitor.id)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Available Monitors */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Available Monitors</h3>
          {monitors.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Monitor className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-2 text-sm">No monitors available</p>
              <p className="text-xs">Create monitors first to add them to your status page</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {monitors.map((monitor: MonitorModel) => {
                const isSelected = selectedMonitors.some(m => m.id === monitor.id);
                return (
                  <div
                    key={monitor.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleMonitorToggle(monitor)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Monitor className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{monitor.name}</span>
                      </div>
                      {isSelected && (
                        <div className="w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-gray-500">{monitor.type}</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(monitor.currentStatus)}`}>
                        {monitor.currentStatus}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Preview */}
        {selectedMonitors.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {watch('name') || 'Status Page Name'}
                </h2>
                <p className="text-gray-600 mt-2">
                  {watch('description') || 'Status page description'}
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {selectedMonitors.map((monitor) => (
                  <div key={monitor.id} className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">{monitor.name}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(monitor.currentStatus)}`}>
                        {monitor.currentStatus}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{monitor.type}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/status-pages')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createStatusPageMutation.isPending || selectedMonitors.length === 0}
            className="btn btn-primary flex items-center"
          >
            {createStatusPageMutation.isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Status Page
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStatusPagePage;
