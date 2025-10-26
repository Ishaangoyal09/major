import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface AlertCardProps {
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  time: string;
  icon: LucideIcon;
}

const AlertCard: React.FC<AlertCardProps> = ({ title, message, severity, time, icon: Icon }) => {
  const severityClasses = {
    low: 'border-yellow-500/30 bg-yellow-500/10',
    medium: 'border-orange-500/30 bg-orange-500/10',
    high: 'border-red-500/30 bg-red-500/10'
  };

  const severityColors = {
    low: 'text-yellow-400',
    medium: 'text-orange-400',
    high: 'text-red-400'
  };

  return (
    <div className={`backdrop-blur-sm border rounded-xl p-4 hover:bg-opacity-20 transition-all ${severityClasses[severity]}`}>
      <div className="flex items-start gap-4">
        <Icon className={`w-5 h-5 mt-1 ${severityColors[severity]}`} />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-white">{title}</h4>
            <span className={`text-xs px-2 py-1 rounded-full border ${severityClasses[severity]} ${severityColors[severity]} uppercase font-medium`}>
              {severity}
            </span>
          </div>
          <p className="text-gray-300 text-sm mb-2">{message}</p>
          <p className="text-gray-500 text-xs">{time}</p>
        </div>
      </div>
    </div>
  );
};

export default AlertCard;