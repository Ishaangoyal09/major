import React from 'react';
import { BarChart3, PieChart, TrendingUp, Activity } from 'lucide-react';

interface ChartPlaceholderProps {
  title: string;
  type: 'line' | 'pie' | 'bar' | 'multi-line';
  description: string;
  className?: string;
}

const ChartPlaceholder: React.FC<ChartPlaceholderProps> = ({ title, type, description, className = '' }) => {
  const icons = {
    line: TrendingUp,
    pie: PieChart,
    bar: BarChart3,
    'multi-line': Activity
  };
  
  const Icon = icons[type];

  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>
        <Icon className="w-6 h-6 text-blue-400" />
      </div>
      
      <div className="h-64 bg-slate-700/30 rounded-xl border border-slate-600/50 flex items-center justify-center">
        <div className="text-center">
          <Icon className="w-12 h-12 text-gray-500 mx-auto mb-2" />
          <p className="text-gray-500 text-sm">Chart will render here</p>
          <p className="text-gray-600 text-xs">Connect real-time data to display</p>
        </div>
      </div>
    </div>
  );
};

export default ChartPlaceholder;