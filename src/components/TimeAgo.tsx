import React from 'react';
import { formatDistanceToNow, format } from 'date-fns';

interface TimeAgoProps {
  date: Date | string;
  showTooltip?: boolean;
  className?: string;
  format?: 'relative' | 'absolute';
}

const TimeAgo: React.FC<TimeAgoProps> = ({
  date,
  showTooltip = true,
  className = '',
  format: formatType = 'relative',
}) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const relativeTime = formatDistanceToNow(dateObj, { addSuffix: true });
  const absoluteTime = format(dateObj, 'PPpp');

  const content = formatType === 'relative' ? relativeTime : absoluteTime;

  if (showTooltip) {
    return (
      <time
        dateTime={dateObj.toISOString()}
        title={absoluteTime}
        className={`cursor-help ${className}`}
      >
        {content}
      </time>
    );
  }

  return (
    <time dateTime={dateObj.toISOString()} className={className}>
      {content}
    </time>
  );
};

export default TimeAgo;
