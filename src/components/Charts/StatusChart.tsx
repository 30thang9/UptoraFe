import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface StatusChartProps {
  data: Array<{
    time: string;
    up: number;
    down: number;
    degraded: number;
    maintenance: number;
  }>;
  height?: number;
}

const StatusChart: React.FC<StatusChartProps> = ({ data, height = 300 }) => {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="time" 
            stroke="#666"
            fontSize={12}
            tickFormatter={(value) => new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
            labelFormatter={(value) => new Date(value).toLocaleString()}
            formatter={(value: number, name: string) => [`${value}%`, name]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="up"
            stroke="#22c55e"
            strokeWidth={2}
            dot={false}
            name="Up"
          />
          <Line
            type="monotone"
            dataKey="down"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
            name="Down"
          />
          <Line
            type="monotone"
            dataKey="degraded"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            name="Degraded"
          />
          <Line
            type="monotone"
            dataKey="maintenance"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name="Maintenance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatusChart;
