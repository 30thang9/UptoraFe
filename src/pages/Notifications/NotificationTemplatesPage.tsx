import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  FileText, 
  Plus, 
  Edit, 
  Save
} from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import { notificationService } from '../../services/notificationService';
import type { NotificationTemplate } from '../../services/notificationService';
import toast from 'react-hot-toast';

const NotificationTemplatesPage: React.FC = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<NotificationTemplate | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<Partial<NotificationTemplate>>({});

  const queryClient = useQueryClient();

  const { data: templatesData, isLoading } = useQuery({
    queryKey: ['notification-templates'],
    queryFn: () => notificationService.getNotificationTemplates(),
  });

  const createTemplateMutation = useMutation({
    mutationFn: (data: Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>) =>
      notificationService.createNotificationTemplate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notification-templates'] });
      setIsCreateModalOpen(false);
      setEditingTemplate({});
      toast.success('Template created successfully');
    },
    onError: (error: unknown) => {
      toast.error('Failed to create template');
      console.error('Create template error:', error);
    },
  });

  const updateTemplateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>> }) =>
      notificationService.updateNotificationTemplate(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notification-templates'] });
      setIsEditModalOpen(false);
      setEditingTemplate({});
      setSelectedTemplate(null);
      toast.success('Template updated successfully');
    },
    onError: (error: unknown) => {
      toast.error('Failed to update template');
      console.error('Update template error:', error);
    },
  });

  const deleteTemplateMutation = useMutation({
    mutationFn: (id: string) => notificationService.deleteNotificationTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notification-templates'] });
      toast.success('Template deleted successfully');
    },
    onError: (error: unknown) => {
      toast.error('Failed to delete template');
      console.error('Delete template error:', error);
    },
  });

  const breadcrumbItems = [
    { label: 'Notifications', href: '/notifications' },
    { label: 'Templates', current: true },
  ];

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      incident: { label: 'Incident', className: 'bg-red-100 text-red-800' },
      uptime: { label: 'Uptime', className: 'bg-green-100 text-green-800' },
      maintenance: { label: 'Maintenance', className: 'bg-blue-100 text-blue-800' },
      custom: { label: 'Custom', className: 'bg-gray-100 text-gray-800' },
    };

    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.custom;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const columns = [
    {
      key: 'name' as keyof NotificationTemplate,
      label: 'Template Name',
      sortable: true,
      render: (value: string, item: NotificationTemplate) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          {item.isDefault && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800">
              Default
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'type' as keyof NotificationTemplate,
      label: 'Type',
      sortable: true,
      render: (value: string) => getTypeBadge(value),
    },
    {
      key: 'subject' as keyof NotificationTemplate,
      label: 'Subject',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-900 truncate max-w-xs" title={value}>
          {value}
        </div>
      ),
    },
    {
      key: 'createdAt' as keyof NotificationTemplate,
      label: 'Created',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  const handleCreate = () => {
    setEditingTemplate({
      name: '',
      subject: '',
      body: '',
      type: 'custom',
      isDefault: false,
    });
    setIsCreateModalOpen(true);
  };

  const handleEdit = (template: NotificationTemplate) => {
    setSelectedTemplate(template);
    setEditingTemplate(template);
    setIsEditModalOpen(true);
  };

  const handlePreview = (template: NotificationTemplate) => {
    setSelectedTemplate(template);
    setIsPreviewModalOpen(true);
  };

  const handleDelete = (template: NotificationTemplate) => {
    if (window.confirm(`Are you sure you want to delete "${template.name}"?`)) {
      deleteTemplateMutation.mutate(template.id);
    }
  };

  const handleSave = () => {
    if (isCreateModalOpen) {
      createTemplateMutation.mutate(editingTemplate as Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>);
    } else if (isEditModalOpen && selectedTemplate) {
      updateTemplateMutation.mutate({
        id: selectedTemplate.id,
        data: editingTemplate,
      });
    }
  };

  const handleCopy = (template: NotificationTemplate) => {
    setEditingTemplate({
      ...template,
      name: `${template.name} (Copy)`,
      isDefault: false,
    });
    setIsCreateModalOpen(true);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const templates = templatesData || [];

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Notification Templates
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage notification templates
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={handleCreate}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Template
          </button>
        </div>
      </div>

      {/* Templates Table */}
      {templates.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No templates found"
          description="Create your first notification template to get started."
          action={{
            label: 'Create Template',
            onClick: handleCreate,
          }}
        />
      ) : (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Templates ({templates.length})
            </h3>
          </div>
          <DataTable
            data={templates}
            columns={columns}
            onRowClick={(template) => handlePreview(template)}
            emptyMessage="No templates available"
          />
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isCreateModalOpen || isEditModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setIsEditModalOpen(false);
          setEditingTemplate({});
          setSelectedTemplate(null);
        }}
        title={isCreateModalOpen ? 'Create Template' : 'Edit Template'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Template Name
            </label>
            <input
              type="text"
              value={editingTemplate.name || ''}
              onChange={(e) => setEditingTemplate(prev => ({ ...prev, name: e.target.value }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Enter template name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type
            </label>
            <select
              value={editingTemplate.type || 'custom'}
              onChange={(e) => setEditingTemplate(prev => ({ ...prev, type: e.target.value as 'incident' | 'uptime' | 'maintenance' | 'custom' }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            >
              <option value="incident">Incident</option>
              <option value="uptime">Uptime</option>
              <option value="maintenance">Maintenance</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={editingTemplate.subject || ''}
              onChange={(e) => setEditingTemplate(prev => ({ ...prev, subject: e.target.value }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Enter email subject"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Body
            </label>
            <textarea
              value={editingTemplate.body || ''}
              onChange={(e) => setEditingTemplate(prev => ({ ...prev, body: e.target.value }))}
              rows={8}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Enter template body (supports variables like {{monitor.name}}, {{incident.title}}, etc.)"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isDefault"
              checked={editingTemplate.isDefault || false}
              onChange={(e) => setEditingTemplate(prev => ({ ...prev, isDefault: e.target.checked }))}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="isDefault" className="ml-2 block text-sm text-gray-900">
              Set as default template for this type
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => {
                setIsCreateModalOpen(false);
                setIsEditModalOpen(false);
                setEditingTemplate({});
                setSelectedTemplate(null);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={createTemplateMutation.isPending || updateTemplateMutation.isPending}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              <Save className="h-4 w-4 mr-2" />
              {isCreateModalOpen ? 'Create' : 'Update'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Preview Modal */}
      <Modal
        isOpen={isPreviewModalOpen}
        onClose={() => {
          setIsPreviewModalOpen(false);
          setSelectedTemplate(null);
        }}
        title="Template Preview"
      >
        {selectedTemplate && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {selectedTemplate.name}
              </h3>
              <div className="flex items-center space-x-2 mb-4">
                {getTypeBadge(selectedTemplate.type)}
                {selectedTemplate.isDefault && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800">
                    Default
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-900">
                {selectedTemplate.subject}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Body
              </label>
              <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-900 whitespace-pre-wrap">
                {selectedTemplate.body}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={() => {
                  setIsPreviewModalOpen(false);
                  setSelectedTemplate(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setIsPreviewModalOpen(false);
                  handleEdit(selectedTemplate);
                }}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default NotificationTemplatesPage;
