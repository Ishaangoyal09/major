import React, { useState } from 'react';
import { Upload, Play, FileText, Database } from 'lucide-react';
import CsvUpload from './CsvUpload';
import CsvDataViewer from './CsvDataViewer';

interface CsvData {
  headers: string[];
  rows: any[];
  fileName: string;
  fileSize: number;
  uploadTime: Date;
}

const ControlPanel: React.FC = () => {
  const [csvData, setCsvData] = useState<CsvData | null>(null);
  const [showDataViewer, setShowDataViewer] = useState(false);

  const handleCsvUpload = (data: CsvData) => {
    setCsvData(data);
    setShowDataViewer(true);
  };

  const handleAnalysisComplete = (analysis: any) => {
    console.log('Analysis completed:', analysis);
    // You can add additional logic here to handle the analysis results
  };

  const handleCloseDataViewer = () => {
    setShowDataViewer(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="text-center">
            <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Upload CSV</h3>
            <p className="text-gray-400 text-sm mb-4">
              Drag and drop your security data files
            </p>
            <CsvUpload onCsvUpload={handleCsvUpload} onAnalysisComplete={handleAnalysisComplete} />
          </div>
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="text-center">
            <Play className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Real-time Monitoring</h3>
            <p className="text-gray-400 text-sm mb-6">
              Start live system monitoring
            </p>
            <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all">
              Start Monitoring
            </button>
          </div>
        </div>
      </div>

      {/* CSV Data Section */}
      {csvData && (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold">Uploaded Data</h3>
            </div>
            <button
              onClick={() => setShowDataViewer(!showDataViewer)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <FileText className="w-4 h-4" />
              {showDataViewer ? 'Hide Data' : 'View Data'}
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-400">File:</span>
              <p className="font-medium">{csvData.fileName}</p>
            </div>
            <div>
              <span className="text-gray-400">Rows:</span>
              <p className="font-medium">{csvData.rows.length.toLocaleString()}</p>
            </div>
            <div>
              <span className="text-gray-400">Columns:</span>
              <p className="font-medium">{csvData.headers.length}</p>
            </div>
            <div>
              <span className="text-gray-400">Uploaded:</span>
              <p className="font-medium">{csvData.uploadTime.toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* CSV Data Viewer */}
      {showDataViewer && csvData && (
        <CsvDataViewer csvData={csvData} onClose={handleCloseDataViewer} />
      )}
    </div>
  );
};

export default ControlPanel;