import React, { useState } from 'react';
import DashboardNav from '../components/DashboardNav';
import SafeDataBanner from '../components/SafeDataBanner';
import ControlPanel from '../components/ControlPanel';
import MetricsGrid from '../components/MetricsGrid';
import ChartsGrid from '../components/ChartsGrid';
import AlertsSection from '../components/AlertsSection';
import SecurityEventsTable from '../components/SecurityEventsTable';
import RealTimeMonitoring from '../components/RealTimeMonitoring';
import CsvAnalysis from '../components/CsvAnalysis';
import { useHealthCheck } from '../hooks/useApi';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'monitoring' | 'analysis'>('overview');
  const { isHealthy } = useHealthCheck();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <DashboardNav />
      <div className="px-6 py-8">
        <SafeDataBanner />
        
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-slate-800/50 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('monitoring')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'monitoring'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Real-Time Monitoring
            </button>
            <button
              onClick={() => setActiveTab('analysis')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'analysis'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              CSV Analysis
            </button>
          </div>
          
          {/* Backend Status */}
          <div className="mt-4 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              isHealthy ? 'bg-green-500' : 'bg-red-500'
            }`} />
            <span className="text-sm text-gray-400">
              Backend {isHealthy ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
              <div className="xl:col-span-2">
                <ControlPanel />
              </div>
              <div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Instructions</h3>
                  <div className="space-y-3 text-sm text-gray-300">
                    <p>• Upload CSV files for analysis</p>
                    <p>• Start real-time monitoring</p>
                    <p>• Review security events</p>
                    <p>• Monitor system metrics</p>
                  </div>
                </div>
              </div>
            </div>

            <MetricsGrid />
            <ChartsGrid />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <AlertsSection />
              <SecurityEventsTable />
            </div>
          </>
        )}

        {activeTab === 'monitoring' && (
          <div className="space-y-8">
            <RealTimeMonitoring />
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-8">
            <CsvAnalysis />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;