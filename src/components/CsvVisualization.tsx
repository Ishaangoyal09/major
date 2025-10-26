import React from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

interface CsvData {
  headers: string[];
  rows: any[];
  fileName: string;
  fileSize: number;
  uploadTime: Date;
}

interface CsvVisualizationProps {
  csvData: CsvData;
}

const CsvVisualization: React.FC<CsvVisualizationProps> = ({ csvData }) => {
  // Get unique values and their counts for a given column
  const getColumnStats = (columnName: string) => {
    const values = csvData.rows.map(row => row[columnName]).filter(value => value && value.trim() !== '');
    const counts = values.reduce((acc: any, value) => {
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(counts)
      .map(([value, count]) => ({ value, count: count as number }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10 values
  };

  // Find columns that might be categorical (have limited unique values)
  const getCategoricalColumns = () => {
    return csvData.headers.filter(header => {
      const uniqueValues = new Set(csvData.rows.map(row => row[header]).filter(v => v && v.trim() !== ''));
      return uniqueValues.size <= 20 && uniqueValues.size > 1;
    });
  };

  const categoricalColumns = getCategoricalColumns();

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="w-6 h-6 text-blue-400" />
        <h3 className="text-lg font-semibold">Data Visualization</h3>
      </div>

      {categoricalColumns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categoricalColumns.slice(0, 4).map(column => {
            const stats = getColumnStats(column);
            const total = stats.reduce((sum, item) => sum + item.count, 0);
            
            return (
              <div key={column} className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-medium mb-3 capitalize">{column.replace(/_/g, ' ')}</h4>
                <div className="space-y-2">
                  {stats.slice(0, 5).map((item, index) => {
                    const percentage = ((item.count / total) * 100).toFixed(1);
                    return (
                      <div key={item.value} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                        <span className="text-sm text-gray-300 flex-1 truncate">{item.value}</span>
                        <span className="text-xs text-gray-400">{percentage}%</span>
                        <div className="w-16 bg-slate-600 rounded-full h-2">
                          <div 
                            className="bg-blue-400 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  Total: {total.toLocaleString()} entries
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <PieChart className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No categorical data found for visualization</p>
          <p className="text-sm mt-2">Upload a CSV with categorical columns for data visualization</p>
        </div>
      )}

      {/* Data Summary */}
      <div className="mt-6 pt-6 border-t border-slate-600">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{csvData.rows.length.toLocaleString()}</div>
            <div className="text-gray-400">Total Records</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{csvData.headers.length}</div>
            <div className="text-gray-400">Columns</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">{categoricalColumns.length}</div>
            <div className="text-gray-400">Visualizable Columns</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">
              {((csvData.fileSize / 1024)).toFixed(1)}KB
            </div>
            <div className="text-gray-400">File Size</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CsvVisualization;

