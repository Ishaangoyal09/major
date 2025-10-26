import React from 'react';
import AlertCard from './AlertCard';
import { AlertTriangle, Zap, Shield, Activity } from 'lucide-react';

const AlertsSection: React.FC = () => {
  const alerts = [
    {
      title: 'Suspicious Login Attempt',
      message: 'Multiple failed login attempts from IP 192.168.1.100',
      severity: 'high' as const,
      time: '2 min ago',
      icon: Shield
    },
    {
      title: 'High CPU Usage',
      message: 'CPU usage exceeded 90% for 5 minutes',
      severity: 'medium' as const,
      time: '8 min ago',
      icon: Activity
    },
    {
      title: 'Network Anomaly',
      message: 'Unusual traffic pattern detected on port 8080',
      severity: 'low' as const,
      time: '15 min ago',
      icon: AlertTriangle
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Real-time Alerts</h2>
      <div className="space-y-4">
        {alerts.map((alert, index) => (
          <AlertCard
            key={index}
            title={alert.title}
            message={alert.message}
            severity={alert.severity}
            time={alert.time}
            icon={alert.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default AlertsSection;