import React from 'react';
import FeatureCard from './FeatureCard';
import { Activity, Network, Brain, Bell, Shield } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Activity,
      title: 'System Health Monitoring',
      description: 'Track CPU, memory, latency, and bandwidth in real time.'
    },
    {
      icon: Network,
      title: 'Network Traffic Analysis',
      description: 'Visualize TCP, UDP, ICMP traffic and detect anomalies.'
    },
    {
      icon: Brain,
      title: 'AI-Powered Threat Detection',
      description: 'Identify failed logins, abnormal IPs, and unusual patterns.'
    },
    {
      icon: Bell,
      title: 'Automated Alerts & Response',
      description: 'Real-time notifications & countermeasures.'
    },
    {
      icon: Shield,
      title: 'Privacy & Ethical Monitoring',
      description: 'Only system-level data monitored.'
    }
  ];

  return (
    <div className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Security Features
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Protect your infrastructure with advanced AI-driven monitoring and threat detection
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;