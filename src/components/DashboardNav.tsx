import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, BarChart3, RefreshCw, Download, LogOut } from 'lucide-react';

const DashboardNav: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-blue-400" />
          <span className="text-xl font-bold text-white">SMARTGUARD</span>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
            Dashboard
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            Forensics
          </button>
          <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button 
            onClick={handleLogout}
            className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNav;