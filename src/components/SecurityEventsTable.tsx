import React from 'react';

const SecurityEventsTable: React.FC = () => {
  const events = [
    {
      time: '14:32:15',
      sourceIp: '192.168.1.100',
      destIp: '10.0.0.1',
      port: '22',
      protocol: 'SSH',
      action: 'BLOCKED',
      severity: 'High',
      status: 'Resolved'
    },
    {
      time: '14:28:42',
      sourceIp: '172.16.0.50',
      destIp: '10.0.0.5',
      port: '80',
      protocol: 'HTTP',
      action: 'ALLOWED',
      severity: 'Low',
      status: 'Monitoring'
    },
    {
      time: '14:25:18',
      sourceIp: '203.0.113.45',
      destIp: '10.0.0.10',
      port: '443',
      protocol: 'HTTPS',
      action: 'BLOCKED',
      severity: 'Medium',
      status: 'Investigating'
    },
    {
      time: '14:22:07',
      sourceIp: '198.51.100.25',
      destIp: '10.0.0.3',
      port: '25',
      protocol: 'SMTP',
      action: 'ALLOWED',
      severity: 'Low',
      status: 'Normal'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'Medium': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'Low': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'Investigating': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'Monitoring': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'Normal': return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Recent Security Events</h2>
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Source IP</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Dest IP</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Port</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Protocol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {events.map((event, index) => (
                <tr key={index} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-mono">{event.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 font-mono">{event.sourceIp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 font-mono">{event.destIp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{event.port}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{event.protocol}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${event.action === 'BLOCKED' ? 'text-red-400 bg-red-500/10 border border-red-500/30' : 'text-green-400 bg-green-500/10 border border-green-500/30'}`}>
                      {event.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getSeverityColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SecurityEventsTable;