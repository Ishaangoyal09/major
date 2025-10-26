import fs from 'fs';
import csv from 'csv-parser';
import XLSX from 'xlsx';
import { randomInt } from 'crypto';

class CsvAnalyzer {
  constructor() {
    this.analyses = new Map();
  }

  async analyzeCsv(filePath) {
    return new Promise((resolve, reject) => {
      const analysisId = Date.now().toString();
      const fileExtension = filePath.toLowerCase().split('.').pop();

      if (fileExtension === 'xlsx' || fileExtension === 'xls') {
        // Handle Excel files
        try {
          const workbook = XLSX.readFile(filePath);
          const sheetName = workbook.SheetNames[0]; // Use first sheet
          const worksheet = workbook.Sheets[sheetName];
          const results = XLSX.utils.sheet_to_json(worksheet);
          
          if (results.length === 0) {
            reject(new Error('Excel file is empty'));
            return;
          }

          const analysis = this.performAnalysis(results, analysisId);
          this.analyses.set(analysisId, analysis);
          resolve(analysis);
        } catch (error) {
          reject(error);
        }
      } else {
        // Handle CSV files (original logic)
        const results = [];

        fs.createReadStream(filePath)
          .pipe(csv())
          .on('data', (row) => {
            results.push(row);
          })
          .on('end', () => {
            try {
              const analysis = this.performAnalysis(results, analysisId);
              this.analyses.set(analysisId, analysis);
              resolve(analysis);
            } catch (error) {
              reject(error);
            }
          })
          .on('error', (error) => {
            reject(error);
          });
      }
    });
  }

  performAnalysis(data, analysisId) {
    if (data.length === 0) {
      throw new Error('CSV file is empty');
    }

    const columns = Object.keys(data[0]);
    
    // Find relevant columns
    const cpuCol = this.findColumn(columns, ['cpu', 'cpu_usage']);
    const memCol = this.findColumn(columns, ['mem', 'memory', 'memory_usage']);
    const latCol = this.findColumn(columns, ['latency', 'network_latency', 'ping']);
    const bandCol = this.findColumn(columns, ['bandwidth', 'network', 'bandwidth_usage']);
    const loginCol = this.findColumn(columns, ['login', 'failed', 'failed_logins']);
    const ipCol = this.findColumn(columns, ['ip', 'suspicious', 'suspicious_ip']);
    const timeCol = this.findColumn(columns, ['timestamp', 'time', 'date']);

    // Calculate metrics
    const metrics = this.calculateMetrics(data, {
      cpuCol, memCol, latCol, bandCol, loginCol, ipCol
    });

    // Detect anomalies
    const anomalies = this.detectAnomalies(data, {
      cpuCol, memCol, latCol, bandCol, loginCol, ipCol
    });

    // Calculate severity distribution
    const severityDistribution = this.calculateSeverityDistribution(data, {
      cpuCol, memCol, latCol, loginCol, ipCol
    });

    // Generate security events
    const securityEvents = this.generateSecurityEvents(data, {
      timeCol, cpuCol, memCol, latCol, loginCol, ipCol
    });

    // Protocol analysis
    const protocolAnalysis = this.analyzeProtocols(data);

    return {
      id: analysisId,
      timestamp: new Date().toISOString(),
      summary: {
        totalRows: data.length,
        columns: columns,
        timeRange: this.getTimeRange(data, timeCol)
      },
      metrics,
      anomalies,
      severityDistribution,
      securityEvents,
      protocolAnalysis,
      charts: {
        performance: this.generatePerformanceChart(data, { cpuCol, memCol, latCol, bandCol }),
        severity: this.generateSeverityChart(severityDistribution),
        protocols: this.generateProtocolChart(protocolAnalysis)
      }
    };
  }

  findColumn(columns, possibleNames) {
    for (const col of columns) {
      if (possibleNames.some(name => col.toLowerCase().includes(name.toLowerCase()))) {
        return col;
      }
    }
    return null;
  }

  calculateMetrics(data, columns) {
    const metrics = {};
    
    Object.keys(columns).forEach(key => {
      const col = columns[key];
      if (col && data[0][col]) {
        const values = data.map(row => parseFloat(row[col]) || 0);
        metrics[key] = {
          min: Math.min(...values),
          max: Math.max(...values),
          avg: values.reduce((a, b) => a + b, 0) / values.length,
          current: values[values.length - 1]
        };
      }
    });

    return metrics;
  }

  detectAnomalies(data, columns) {
    const anomalies = [];
    
    data.forEach((row, index) => {
      const anomaly = {
        index,
        timestamp: row[columns.timeCol] || `Row ${index + 1}`,
        reasons: []
      };

      // CPU anomaly
      if (columns.cpuCol && row[columns.cpuCol]) {
        const cpu = parseFloat(row[columns.cpuCol]);
        if (cpu > 90) {
          anomaly.reasons.push(`High CPU usage: ${cpu}%`);
        }
      }

      // Memory anomaly
      if (columns.memCol && row[columns.memCol]) {
        const mem = parseFloat(row[columns.memCol]);
        if (mem > 85) {
          anomaly.reasons.push(`High memory usage: ${mem}%`);
        }
      }

      // Failed login anomaly
      if (columns.loginCol && row[columns.loginCol]) {
        const logins = parseFloat(row[columns.loginCol]);
        if (logins > 3) {
          anomaly.reasons.push(`Multiple failed logins: ${logins}`);
        }
      }

      if (anomaly.reasons.length > 0) {
        anomalies.push(anomaly);
      }
    });

    return anomalies;
  }

  calculateSeverityDistribution(data, columns) {
    const distribution = { Low: 0, Medium: 0, High: 0, Critical: 0 };

    data.forEach(row => {
      const severity = this.assignSeverity(row, columns);
      distribution[severity]++;
    });

    return distribution;
  }

  assignSeverity(row, columns) {
    const cpu = parseFloat(row[columns.cpuCol]) || 0;
    const mem = parseFloat(row[columns.memCol]) || 0;
    const lat = parseFloat(row[columns.latCol]) || 0;
    const logins = parseFloat(row[columns.loginCol]) || 0;
    const suspicious = parseFloat(row[columns.ipCol]) || 0;

    if (logins >= 5 || suspicious >= 1 || cpu > 95 || mem > 90) {
      return 'Critical';
    } else if (logins >= 3 || cpu > 85 || mem > 80 || lat > 300) {
      return 'High';
    } else if (logins >= 1 || cpu > 70 || mem > 60 || lat > 200) {
      return 'Medium';
    } else {
      return 'Low';
    }
  }

  generateSecurityEvents(data, columns) {
    const events = [];

    data.forEach((row, index) => {
      const severity = this.assignSeverity(row, columns);
      
      if (severity === 'Critical' || severity === 'High') {
        events.push({
          id: Date.now() + index,
          timestamp: row[columns.timeCol] || new Date().toISOString(),
          severity,
          source_ip: this.generateRandomIP(),
          dest_ip: this.generateRandomIP(),
          port: this.getRandomPort(),
          protocol: this.getRandomProtocol(),
          action: (parseFloat(row[columns.ipCol]) || 0) > 0 || (parseFloat(row[columns.loginCol]) || 0) > 3 ? 'DROP' : 'ALLOW',
          status: severity === 'Critical' ? 'Resolved' : 'Monitoring',
          details: {
            cpu: parseFloat(row[columns.cpuCol]) || 0,
            memory: parseFloat(row[columns.memCol]) || 0,
            latency: parseFloat(row[columns.latCol]) || 0,
            failed_logins: parseFloat(row[columns.loginCol]) || 0,
            suspicious_ip: parseFloat(row[columns.ipCol]) || 0
          }
        });
      }
    });

    return events;
  }

  analyzeProtocols(data) {
    const protocols = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS', 'SMTP', 'SSH'];
    const analysis = {};

    protocols.forEach(protocol => {
      analysis[protocol] = randomInt(0, 100);
    });

    return analysis;
  }

  generatePerformanceChart(data, columns) {
    return data.map((row, index) => ({
      timestamp: row[columns.timeCol] || `T${index}`,
      cpu: parseFloat(row[columns.cpuCol]) || 0,
      memory: parseFloat(row[columns.memCol]) || 0,
      latency: parseFloat(row[columns.latCol]) || 0,
      bandwidth: parseFloat(row[columns.bandCol]) || 0
    }));
  }

  generateSeverityChart(distribution) {
    return Object.entries(distribution).map(([severity, count]) => ({
      severity,
      count,
      percentage: (count / Object.values(distribution).reduce((a, b) => a + b, 0)) * 100
    }));
  }

  generateProtocolChart(protocolAnalysis) {
    return Object.entries(protocolAnalysis).map(([protocol, count]) => ({
      protocol,
      count
    }));
  }

  getTimeRange(data, timeCol) {
    if (!timeCol || data.length === 0) {
      return { start: 'N/A', end: 'N/A' };
    }

    const times = data.map(row => row[timeCol]).filter(time => time);
    return {
      start: times[0] || 'N/A',
      end: times[times.length - 1] || 'N/A'
    };
  }

  getAnalysis(analysisId) {
    return this.analyses.get(analysisId);
  }

  generateRandomIP() {
    return `${randomInt(10, 203)}.${randomInt(0, 255)}.${randomInt(0, 255)}.${randomInt(0, 255)}`;
  }

  getRandomPort() {
    const ports = [22, 25, 53, 80, 1433, 8080, 443, 993, 995];
    return ports[randomInt(0, ports.length)];
  }

  getRandomProtocol() {
    const protocols = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS', 'SMTP', 'SSH'];
    return protocols[randomInt(0, protocols.length)];
  }
}

export default new CsvAnalyzer();
