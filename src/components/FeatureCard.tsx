import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 rounded-xl mb-6 group-hover:from-blue-500/30 group-hover:to-purple-600/30 transition-all">
        <Icon className="w-7 h-7 text-blue-400 group-hover:text-blue-300 transition-colors" />
      </div>
      
      <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-300 transition-colors">
        {title}
      </h3>
      
      <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;