import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useCsvAnalysis } from '../hooks/useApi';

interface CsvData {
  headers: string[];
  rows: any[];
  fileName: string;
  fileSize: number;
  uploadTime: Date;
}

interface CsvUploadProps {
  onCsvUpload: (data: CsvData) => void;
  onAnalysisComplete: (analysis: any) => void;
}

const CsvUpload: React.FC<CsvUploadProps> = ({ onCsvUpload, onAnalysisComplete }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { uploadAndAnalyze, analysis, loading, error } = useCsvAnalysis();

  const parseCsv = (csvText: string): CsvData | null => {
    try {
      const lines = csvText.split('\n').filter(line => line.trim());
      if (lines.length === 0) return null;

      const headers = lines[0].split(',').map(header => header.trim().replace(/"/g, ''));
      const rows = lines.slice(1).map(line => {
        const values = line.split(',').map(value => value.trim().replace(/"/g, ''));
        const row: any = {};
        headers.forEach((header, index) => {
          row[header] = values[index] || '';
        });
        return row;
      });

      return {
        headers,
        rows,
        fileName: '',
        fileSize: 0,
        uploadTime: new Date()
      };
    } catch (error) {
      console.error('CSV parsing error:', error);
      return null;
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadStatus('idle');
    setErrorMessage('');

    try {
      const allowedExtensions = ['.csv', '.xls', '.xlsx'];
      const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
      
      if (!allowedExtensions.includes(fileExtension)) {
        throw new Error('Please upload a CSV or Excel file (.csv, .xls, .xlsx)');
      }

      // Upload and analyze CSV using backend API
      const analysisResult = await uploadAndAnalyze(file);
      
      // Create CSV data for display using the analysis result
      const csvData: CsvData = {
        headers: analysisResult?.summary?.columns || [],
        rows: [], // We'll get the actual data from analysis
        fileName: file.name,
        fileSize: file.size,
        uploadTime: new Date()
      };

      onCsvUpload(csvData);
      onAnalysisComplete(analysisResult);
      setUploadStatus('success');
    } catch (error) {
      setUploadStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const getStatusIcon = () => {
    switch (uploadStatus) {
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-400" />;
      default:
        return <Upload className="w-6 h-6 text-blue-400" />;
    }
  };

  const getStatusMessage = () => {
    switch (uploadStatus) {
      case 'success':
        return 'CSV uploaded successfully!';
      case 'error':
        return errorMessage;
      default:
        return 'Drop files here or click to browse';
    }
  };

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
          isDragOver
            ? 'border-blue-400 bg-blue-400/10'
            : uploadStatus === 'success'
            ? 'border-green-400 bg-green-400/10'
            : uploadStatus === 'error'
            ? 'border-red-400 bg-red-400/10'
            : 'border-slate-600 hover:border-blue-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        <div className="flex justify-center mb-4">
          {getStatusIcon()}
        </div>
        
        <p className={`text-sm ${
          uploadStatus === 'success'
            ? 'text-green-400'
            : uploadStatus === 'error'
            ? 'text-red-400'
            : 'text-gray-500'
        }`}>
          {isUploading ? 'Processing CSV...' : getStatusMessage()}
        </p>

        {isUploading && (
          <div className="mt-4">
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-blue-400 h-2 rounded-full animate-pulse w-3/5"></div>
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.xls,.xlsx"
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload CSV or Excel file"
      />

      <div className="text-xs text-gray-500 text-center">
        Supported formats: CSV and Excel files (.csv, .xls, .xlsx)
      </div>
    </div>
  );
};

export default CsvUpload;
