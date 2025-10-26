import React, { useState } from 'react';
import { Play, Square, Activity, Cpu, MemoryStick, Wifi, AlertTriangle, Shield, Clock } from 'lucide-react';
import { useRealTimeMonitoring, useSystemMetrics } from '../hooks/useApi';
import styles from './RealTimeMonitoring.module.css';

const RealTimeMonitoring: React.FC = () => {
  const [duration, setDuration] = useState(10);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const {
    isMonitoring,
    metricsHistory,
    securityEvents,
    loading,
    error,
    isConnected,
    startMonitoring,
    stopMonitoring,
  } = useRealTimeMonitoring();

  const { metrics: currentMetrics, refetch: refetchMetrics } = useSystemMetrics();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-500 bg-red-500/20';
      case 'High': return 'text-orange-500 bg-orange-500/20';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/20';
      case 'Low': return 'text-green-500 bg-green-500/20';
      default: return 'text-gray-500 bg-gray-500/20';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical': return <AlertTriangle className="w-4 h-4" />;
      case 'High': return <Shield className="w-4 h-4" />;
      case 'Medium': return <Activity className="w-4 h-4" />;
      case 'Low': return <Clock className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const handleStartMonitoring = () => {
    startMonitoring(duration);
  };

  const handleStopMonitoring = () => {
    stopMonitoring();
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-semibold">Real-Time Monitoring</h2>
          <div className={`px-2 py-1 rounded-full text-xs ${
            isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-300">Duration:</label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="px-3 py-1 bg-slate-700 border border-slate-600 rounded text-white text-sm"
            disabled={isMonitoring}
            title="Select monitoring duration"
            aria-label="Select monitoring duration"
          >
            <option value={5}>5 seconds</option>
            <option value={10}>10 seconds</option>
            <option value={30}>30 seconds</option>
            <option value={60}>1 minute</option>
          </select>
        </div>

        <button
          onClick={isMonitoring ? handleStopMonitoring : handleStartMonitoring}
          disabled={loading}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            isMonitoring
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isMonitoring ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
        </button>

        <button
          onClick={refetchMetrics}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
        >
          <Activity className="w-4 h-4" />
          Refresh Metrics
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Current Metrics */}
      {currentMetrics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-red-400" />
              <span className="text-sm text-gray-300">CPU Usage</span>
            </div>
            <div className="text-2xl font-bold text-white">{currentMetrics.cpu_usage}%</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <MemoryStick className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-gray-300">Memory Usage</span>
            </div>
            <div className="text-2xl font-bold text-white">{currentMetrics.memory_usage}%</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Wifi className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-300">Latency</span>
            </div>
            <div className="text-2xl font-bold text-white">{currentMetrics.network_latency}ms</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-gray-300">Severity</span>
            </div>
            <div className={`text-lg font-bold ${getSeverityColor(currentMetrics.severity).split(' ')[0]}`}>
              {currentMetrics.severity}
            </div>
          </div>
        </div>
      )}

      {/* Expanded View */}
      {isExpanded && (
        <div className="space-y-6">
          {/* Metrics History Chart */}
          {metricsHistory.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Performance Trends</h3>
              <div className="bg-slate-700/30 rounded-lg p-4">
                <div className="h-64 overflow-x-auto">
                  <div className="flex items-end gap-1 h-full">
                    {metricsHistory.slice(-20).map((metric, index) => (
                      <div key={index} className="flex flex-col items-center gap-1">
                        <div className="flex flex-col gap-1">
                          <div
                            className={`w-4 rounded-t ${styles.metricBar} ${styles.cpuBar} ${styles.cpuBarHeight}`}
                            style={{ '--cpu-height': `${Math.min(metric.cpu_usage, 100)}px` } as React.CSSProperties}
                            title={`CPU: ${metric.cpu_usage}%`}
                          />
                          <div
                            className={`w-4 ${styles.metricBar} ${styles.memoryBar} ${styles.memoryBarHeight}`}
                            style={{ '--memory-height': `${Math.min(metric.memory_usage, 100)}px` } as React.CSSProperties}
                            title={`Memory: ${metric.memory_usage}%`}
                          />
                          <div
                            className={`w-4 rounded-b ${styles.metricBar} ${styles.latencyBar} ${styles.latencyBarHeight}`}
                            style={{ '--latency-height': `${Math.min(metric.network_latency, 100)}px` } as React.CSSProperties}
                            title={`Latency: ${metric.network_latency}ms`}
                          />
                        </div>
                        <span className="text-xs text-gray-400 transform -rotate-45 origin-left">
                          {metric.timestamp.split(' ')[1]?.split(':').slice(0, 2).join(':')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span className="text-gray-300">CPU %</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span className="text-gray-300">Memory %</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-300">Latency (ms)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Events */}
          {securityEvents.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Recent Security Events</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {securityEvents.slice(-10).map((event, index) => (
                  <div
                    key={event.id || index}
                    className={`p-3 rounded-lg border-l-4 ${
                      event.severity === 'Critical' ? 'border-red-500 bg-red-500/10' :
                      event.severity === 'High' ? 'border-orange-500 bg-orange-500/10' :
                      event.severity === 'Medium' ? 'border-yellow-500 bg-yellow-500/10' :
                      'border-green-500 bg-green-500/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(event.severity)}
                        <span className="font-medium">{event.severity}</span>
                        <span className="text-sm text-gray-400">{event.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className={`px-2 py-1 rounded ${
                          event.action === 'DROP' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {event.action}
                        </span>
                        <span className="text-gray-400">{event.status}</span>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-300">
                      <div className="grid grid-cols-2 gap-2">
                        <div>Source: {event.source_ip}</div>
                        <div>Dest: {event.dest_ip}</div>
                        <div>Port: {event.port}</div>
                        <div>Protocol: {event.protocol}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Monitoring Status */}
          {isMonitoring && (
            <div className="bg-blue-500/20 border border-blue-500/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
                <span className="font-medium text-blue-400">Monitoring Active</span>
              </div>
              <p className="text-sm text-gray-300">
                Collecting real-time system metrics and security events...
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RealTimeMonitoring;
