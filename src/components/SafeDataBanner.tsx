import React from 'react';
import { CheckCircle } from 'lucide-react';

const SafeDataBanner: React.FC = () => {
  return (
    <div className="mb-8 backdrop-blur-sm bg-green-500/10 border border-green-400/30 rounded-xl p-4 flex items-center gap-3">
      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
      <p className="text-green-300">
        Safe Data Environment Active - Processing authorized educational datasets only
      </p>
    </div>
  );
};

export default SafeDataBanner;