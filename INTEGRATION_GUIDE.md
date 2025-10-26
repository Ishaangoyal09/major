# SmartGuard Integration Guide

## Overview
This guide will help you integrate your Python Colab backend code with your React frontend to create a comprehensive real-time monitoring and CSV analysis system.

## What's Been Integrated

### Backend Features (Node.js/Express)
- **Real-time System Monitoring**: CPU, memory, network latency, bandwidth usage
- **Security Event Detection**: Failed logins, suspicious IPs, threat severity analysis
- **CSV Analysis Engine**: Upload and analyze CSV files with anomaly detection
- **WebSocket Support**: Real-time data streaming to frontend
- **REST API**: Complete API endpoints for all functionality

### Frontend Features (React/TypeScript)
- **Real-Time Monitoring Dashboard**: Live system metrics with charts
- **CSV Analysis Interface**: Drag-and-drop CSV upload with comprehensive analysis
- **Security Events Table**: Real-time security event monitoring
- **Tabbed Interface**: Organized view of different functionalities
- **WebSocket Integration**: Real-time updates without page refresh

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Backend Server
```bash
npm run server
```
The backend will start on `http://localhost:3001`

### 3. Start the Frontend (in a new terminal)
```bash
npm run dev
```
The frontend will start on `http://localhost:5173`

### 4. Start Both Together (Optional)
```bash
npm run dev:full
```

## API Endpoints

### System Metrics
- `GET /api/metrics` - Get current system metrics
- `POST /api/monitoring/start` - Start real-time monitoring
- `POST /api/monitoring/stop` - Stop real-time monitoring

### CSV Analysis
- `POST /api/csv/upload` - Upload and analyze CSV file
- `GET /api/csv/analysis/:id` - Get analysis results

### Security Events
- `GET /api/security/events` - Get security events and summary

### Health Check
- `GET /api/health` - Check backend health status

## WebSocket Events

The backend broadcasts real-time updates via WebSocket:
```javascript
{
  type: 'metrics_update',
  data: {
    timestamp: '14:30:25',
    cpu_usage: 45.2,
    memory_usage: 67.8,
    network_latency: 23.5,
    bandwidth_usage: 12.3,
    failed_logins: 1,
    suspicious_ip: 0,
    severity: 'Medium'
  },
  history: [...], // Last 20 metrics
  events: [...]    // Last 10 security events
}
```

## Usage Guide

### Real-Time Monitoring
1. Go to the "Real-Time Monitoring" tab
2. Select monitoring duration (5s, 10s, 30s, 1min)
3. Click "Start Monitoring" to begin real-time data collection
4. View live charts and security events
5. Click "Stop Monitoring" when done

### CSV Analysis
1. Go to the "CSV Analysis" tab
2. Drag and drop a CSV file or click "Choose File"
3. Click "Analyze" to process the file
4. View comprehensive analysis including:
   - Performance metrics
   - Threat severity distribution
   - Security events
   - Protocol analysis
   - Detected anomalies
5. Export analysis report as JSON

### CSV File Format
Your CSV should contain columns like:
- `timestamp` or `time` - Timestamp data
- `cpu_usage` or `cpu` - CPU usage percentage
- `memory_usage` or `memory` - Memory usage percentage
- `network_latency` or `latency` - Network latency in ms
- `bandwidth_usage` or `bandwidth` - Bandwidth usage
- `failed_logins` or `login` - Number of failed login attempts
- `suspicious_ip` or `ip` - Suspicious IP indicators

## Features from Your Colab Code

### ✅ Implemented
- Real-time system monitoring with psutil-like functionality
- CSV upload and analysis
- Security event detection and severity classification
- Protocol analysis (TCP, UDP, ICMP)
- Anomaly detection based on statistical thresholds
- Real-time charts and visualizations
- WebSocket-based live updates
- Comprehensive dashboard interface

### 🔄 Enhanced
- Better error handling and user feedback
- Responsive design with modern UI
- Real-time WebSocket communication
- Comprehensive API structure
- TypeScript type safety
- Modular component architecture

## Troubleshooting

### Backend Issues
- Ensure Node.js is installed (v16+)
- Check if port 3001 is available
- Verify all dependencies are installed: `npm install`

### Frontend Issues
- Ensure React development server is running
- Check browser console for errors
- Verify WebSocket connection status

### CSV Analysis Issues
- Ensure CSV file has proper headers
- Check file size (large files may take longer)
- Verify CSV format matches expected columns

## Next Steps

1. **Customize Thresholds**: Modify severity thresholds in `server/services/systemMonitor.js`
2. **Add More Metrics**: Extend system monitoring in `server/services/systemMonitor.js`
3. **Enhance Analysis**: Add more analysis algorithms in `server/services/csvAnalyzer.js`
4. **Deploy**: Consider deploying backend to cloud services like Heroku or AWS
5. **Security**: Add authentication and authorization for production use

## File Structure
```
project/
├── server/
│   ├── index.js              # Main server file
│   └── services/
│       ├── systemMonitor.js  # Real-time monitoring logic
│       └── csvAnalyzer.js    # CSV analysis engine
├── src/
│   ├── components/
│   │   ├── RealTimeMonitoring.tsx  # Real-time monitoring UI
│   │   └── CsvAnalysis.tsx         # CSV analysis UI
│   ├── hooks/
│   │   └── useApi.ts              # API integration hooks
│   └── pages/
│       └── Dashboard.tsx          # Updated dashboard
└── package.json                    # Updated dependencies
```

Your Python Colab code has been successfully integrated into a modern, scalable web application!
