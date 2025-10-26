import React, { useState } from 'react';
import { Upload, FileText, BarChart3, AlertTriangle, Shield, Activity, Clock, Download } from 'lucide-react';
import { useCsvAnalysis } from '../hooks/useApi';

interface AnalysisData {
  id: string;
  timestamp: string;
  summary: {
    totalRows: number;
    columns: string[];
    timeRange: { start: string; end: string };
  };
  metrics: any;
  anomalies: any[];
  severityDistribution: any;
  securityEvents: any[];
  protocolAnalysis: any;
  charts: {
    performance: any[];
    severity: any[];
    protocols: any[];
  };
}

const CsvAnalysis: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  const { analysis, loading, error, uploadAndAnalyze } = useCsvAnalysis();

  const handleFileSelect = (file: File) => {
    const allowedExtensions = ['.csv', '.xls', '.xlsx'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (allowedExtensions.includes(fileExtension)) {
      setSelectedFile(file);
    } else {
      alert('Please select a CSV or Excel file (.csv, .xls, .xlsx)');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      uploadAndAnalyze(selectedFile);
    }
  };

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

  const exportAnalysis = () => {
    if (!analysis) return;
    
    const report = {
      timestamp: analysis.timestamp,
      summary: analysis.summary,
      metrics: analysis.metrics,
      anomalies: analysis.anomalies,
      severityDistribution: analysis.severityDistribution,
      securityEvents: analysis.securityEvents
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartguard-analysis-${analysis.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-semibold">CSV Analysis</h2>
        </div>
        {analysis && (
          <button
            onClick={exportAnalysis}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
        )}
      </div>

      {/* File Upload */}
      {!analysis && (
        <div className="mb-6">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? 'border-blue-400 bg-blue-400/10'
                : 'border-slate-600 hover:border-slate-500'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Upload CSV or Excel File</h3>
            <p className="text-gray-400 mb-4">
              Drag and drop your CSV or Excel file here, or click to browse
            </p>
            <input
              type="file"
              accept=".csv,.xls,.xlsx"
              onChange={handleFileInput}
              className="hidden"
              id="csv-upload"
            />
            <label
              htmlFor="csv-upload"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4" />
              Choose File
            </label>
          </div>

          {selectedFile && (
            <div className="mt-4 p-4 bg-slate-700/50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span className="text-white">{selectedFile.name}</span>
                  <span className="text-gray-400 text-sm">
                    ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    loading
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Summary */}
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Analysis Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{analysis.summary.totalRows}</div>
                <div className="text-sm text-gray-400">Total Rows</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{analysis.summary.columns.length}</div>
                <div className="text-sm text-gray-400">Columns</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">{analysis.anomalies.length}</div>
                <div className="text-sm text-gray-400">Anomalies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{analysis.securityEvents.length}</div>
                <div className="text-sm text-gray-400">Security Events</div>
              </div>
            </div>
          </div>

          {/* Severity Distribution */}
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Threat Severity Distribution</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(analysis.severityDistribution).map(([severity, count]) => (
                <div key={severity} className="text-center">
                  <div className={`text-2xl font-bold ${getSeverityColor(severity).split(' ')[0]}`}>
                    {count as number}
                  </div>
                  <div className="text-sm text-gray-400">{severity}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          {analysis.metrics && (
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(analysis.metrics).map(([metric, data]: [string, any]) => (
                  <div key={metric} className="bg-slate-600/30 rounded-lg p-3">
                    <h4 className="font-medium text-white mb-2 capitalize">{metric.replace('_', ' ')}</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-400">Min:</span>
                        <span className="text-white ml-2">{data.min?.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Max:</span>
                        <span className="text-white ml-2">{data.max?.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Avg:</span>
                        <span className="text-white ml-2">{data.avg?.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Current:</span>
                        <span className="text-white ml-2">{data.current?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Events */}
          {analysis.securityEvents.length > 0 && (
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Security Events</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {analysis.securityEvents.map((event, index) => (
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

          {/* Protocol Analysis */}
          {analysis.protocolAnalysis && (
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Protocol Analysis</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(analysis.protocolAnalysis).map(([protocol, count]: [string, any]) => (
                  <div key={protocol} className="text-center">
                    <div className="text-xl font-bold text-purple-400">{count}</div>
                    <div className="text-sm text-gray-400">{protocol}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Anomalies */}
          {analysis.anomalies.length > 0 && (
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Detected Anomalies</h3>
              <div className="space-y-2">
                {analysis.anomalies.slice(0, 10).map((anomaly, index) => (
                  <div key={index} className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span className="font-medium text-yellow-400">Row {anomaly.index + 1}</span>
                      <span className="text-sm text-gray-400">{anomaly.timestamp}</span>
                    </div>
                    <div className="text-sm text-gray-300">
                      {anomaly.reasons.join(', ')}
                    </div>
                  </div>
                ))}
                {analysis.anomalies.length > 10 && (
                  <div className="text-center text-gray-400 text-sm">
                    ... and {analysis.anomalies.length - 10} more anomalies
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CsvAnalysis;
