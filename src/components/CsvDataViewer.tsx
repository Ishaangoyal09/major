import React, { useState } from 'react';
import { FileText, Download, Search, Eye, EyeOff, ChevronLeft, ChevronRight, X, BarChart3 } from 'lucide-react';
import CsvVisualization from './CsvVisualization';

interface CsvData {
  headers: string[];
  rows: any[];
  fileName: string;
  fileSize: number;
  uploadTime: Date;
}

interface CsvDataViewerProps {
  csvData: CsvData;
  onClose: () => void;
}

const CsvDataViewer: React.FC<CsvDataViewerProps> = ({ csvData, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(new Set(csvData.headers));
  const [showVisualization, setShowVisualization] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredRows = csvData.rows.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRows = filteredRows.slice(startIndex, endIndex);

  const toggleColumnVisibility = (column: string) => {
    const newVisibleColumns = new Set(visibleColumns);
    if (newVisibleColumns.has(column)) {
      newVisibleColumns.delete(column);
    } else {
      newVisibleColumns.add(column);
    }
    setVisibleColumns(newVisibleColumns);
  };

  const exportToCsv = () => {
    const visibleHeaders = csvData.headers.filter(header => visibleColumns.has(header));
    const csvContent = [
      visibleHeaders.join(','),
      ...filteredRows.map(row => 
        visibleHeaders.map(header => `"${row[header] || ''}"`).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `filtered_${csvData.fileName}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold">{csvData.fileName}</h3>
          </div>
          <div className="text-sm text-gray-400 space-y-1">
            <p>Size: {formatFileSize(csvData.fileSize)}</p>
            <p>Rows: {csvData.rows.length.toLocaleString()}</p>
            <p>Columns: {csvData.headers.length}</p>
            <p>Uploaded: {csvData.uploadTime.toLocaleString()}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
          aria-label="Close data viewer"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search data..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />
        </div>

        {/* Export Button */}
        <button
          onClick={exportToCsv}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </button>

        {/* Visualization Toggle */}
        <button
          onClick={() => setShowVisualization(!showVisualization)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            showVisualization
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'bg-slate-700 hover:bg-slate-600 text-gray-300'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          {showVisualization ? 'Hide Charts' : 'Show Charts'}
        </button>
      </div>

      {/* Column Visibility Controls */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Visible Columns:</h4>
        <div className="flex flex-wrap gap-2">
          {csvData.headers.map(header => (
            <button
              key={header}
              onClick={() => toggleColumnVisibility(header)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${
                visibleColumns.has(header)
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {visibleColumns.has(header) ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              {header}
            </button>
          ))}
        </div>
      </div>

      {/* Visualization Section */}
      {showVisualization && (
        <div className="mb-6">
          <CsvVisualization csvData={csvData} />
        </div>
      )}

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-600">
              {csvData.headers
                .filter(header => visibleColumns.has(header))
                .map(header => (
                  <th key={header} className="text-left py-3 px-2 font-medium text-gray-300">
                    {header}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {currentRows.map((row, index) => (
              <tr key={startIndex + index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                {csvData.headers
                  .filter(header => visibleColumns.has(header))
                  .map(header => (
                    <td key={header} className="py-3 px-2 text-gray-300">
                      {row[header] || '-'}
                    </td>
                  ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-gray-400">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredRows.length)} of {filteredRows.length} entries
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-2 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {filteredRows.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          No data found matching your search criteria.
        </div>
      )}
    </div>
  );
};

export default CsvDataViewer;
