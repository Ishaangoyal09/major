import React from 'react';
import ChartPlaceholder from './ChartPlaceholder';

const ChartsGrid: React.FC = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Analytics Dashboard</h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartPlaceholder
          title="Security Events Timeline"
          type="line"
          description="Real-time security event monitoring"
        />
        <ChartPlaceholder
          title="Threat Severity Distribution"
          type="pie"
          description="Breakdown of threat levels"
        />
        <ChartPlaceholder
          title="System Performance Metrics"
          type="multi-line"
          description="CPU, Memory, Latency, Network usage over time"
          className="xl:col-span-2"
        />
        <ChartPlaceholder
          title="Protocol Usage"
          type="bar"
          description="Network protocol distribution"
        />
      </div>
    </div>
  );
};

export default ChartsGrid;