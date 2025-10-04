import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Pause, Wrench, Clock } from 'lucide-react';
import { MonitorStatus } from '../types';

interface StatusBadgeProps {
  status: MonitorStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const getStatusConfig = (status: MonitorStatus) => {
    switch (status) {
      case MonitorStatus.Up:
        return {
          label: 'Up',
          icon: CheckCircle,
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          iconColor: 'text-green-500',
        };
      case MonitorStatus.Down:
        return {
          label: 'Down',
          icon: XCircle,
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          iconColor: 'text-red-500',
        };
      case MonitorStatus.Degraded:
        return {
          label: 'Degraded',
          icon: AlertTriangle,
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          iconColor: 'text-yellow-500',
        };
      case MonitorStatus.Paused:
        return {
          label: 'Paused',
          icon: Pause,
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          iconColor: 'text-gray-500',
        };
      case MonitorStatus.Maintenance:
        return {
          label: 'Maintenance',
          icon: Wrench,
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-800',
          iconColor: 'text-blue-500',
        };
      case MonitorStatus.Pending:
        return {
          label: 'Pending',
          icon: Clock,
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          iconColor: 'text-gray-500',
        };
      default:
        return {
          label: 'Unknown',
          icon: AlertTriangle,
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          iconColor: 'text-gray-500',
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-2.5 py-1.5 text-sm',
    lg: 'px-3 py-2 text-base',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${config.bgColor} ${config.textColor} ${sizeClasses[size]} ${className}`}
    >
      {showIcon && (
        <Icon className={`${iconSizes[size]} ${config.iconColor} mr-1.5`} />
      )}
      {config.label}
    </span>
  );
};

export default StatusBadge;
