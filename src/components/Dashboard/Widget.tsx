import React from 'react';
import { type LucideIcon, MoreHorizontal, RefreshCw } from 'lucide-react';

interface WidgetProps {
  title: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  actions?: React.ReactNode;
  loading?: boolean;
  error?: string;
  onRefresh?: () => void;
  className?: string;
}

const Widget: React.FC<WidgetProps> = ({
  title,
  children,
  icon: Icon,
  actions,
  loading = false,
  error,
  onRefresh,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {Icon && (
              <div className="flex-shrink-0">
                <Icon className="h-5 w-5 text-gray-400" />
              </div>
            )}
            <h3 className="ml-3 text-lg font-medium text-gray-900">{title}</h3>
          </div>
          <div className="flex items-center space-x-2">
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={loading}
                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            )}
            {actions}
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <div className="text-red-500 text-sm">{error}</div>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default Widget;
