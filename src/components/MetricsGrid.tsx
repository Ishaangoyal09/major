import React from 'react';
import MetricCard from './MetricCard';
import { Shield, AlertTriangle, Zap, Cpu, HardDrive, Timer } from 'lucide-react';

const MetricsGrid: React.FC = () => {
  const metrics = [
    {
      title: 'Security Events',
      value: '1,247',
      change: '+12%',
      trend: 'up' as const,
      icon: Shield,
      color: 'blue'
    },
    {
      title: 'Anomalies Detected',
      value: '23',
      change: '-8%',
      trend: 'down' as const,
      icon: AlertTriangle,
      color: 'yellow'
    },
    {
      title: 'Critical Alerts',
      value: '5',
      change: '+2',
      trend: 'up' as const,
      icon: Zap,
      color: 'red'
    },
    {
      title: 'Avg CPU Usage',
      value: '68%',
      change: '+3%',
      trend: 'up' as const,
      icon: Cpu,
      color: 'green'
    },
    {
      title: 'Memory Usage',
      value: '12.4 GB',
      change: '+1.2 GB',
      trend: 'up' as const,
      icon: HardDrive,
      color: 'purple'
    },
    {
      title: 'Avg Latency',
      value: '45ms',
      change: '-5ms',
      trend: 'down' as const,
      icon: Timer,
      color: 'cyan'
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">System Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
            icon={metric.icon}
            color={metric.color}
          />
        ))}
      </div>
    </div>
  );
};

export default MetricsGrid;