import si from 'systeminformation';
import ping from 'ping';
import { randomInt } from 'crypto';

class SystemMonitor {
  constructor() {
    this.isMonitoring = false;
    this.monitoringInterval = null;
    this.metricsHistory = [];
    this.securityEvents = [];
  }

  async getCurrentMetrics() {
    try {
      const timestamp = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false
      }).split(', ')[1];

      // Get system metrics
      const cpu = await si.currentLoad();
      const memory = await si.mem();
      const network = await si.networkStats();
      
      // Get network latency
      let latency = 0;
      try {
        const pingResult = await ping.promise.probe('8.8.8.8');
        latency = pingResult.time;
      } catch (error) {
        latency = Math.random() * 50 + 10; // Fallback random latency
      }

      // Simulate security metrics (replace with real data sources)
      const failedLogins = randomInt(0, 4);
      const suspiciousIP = randomInt(0, 2);

      const metrics = {
        timestamp,
        cpu_usage: Math.round(cpu.currentLoad),
        memory_usage: Math.round(memory.used / memory.total * 100),
        network_latency: Math.round(latency),
        bandwidth_usage: Math.round(network[0]?.tx_sec / 1024 / 1024 || 0), // MB/s
        failed_logins: failedLogins,
        suspicious_ip: suspiciousIP,
        severity: this.calculateSeverity({
          cpu_usage: cpu.currentLoad,
          memory_usage: memory.used / memory.total * 100,
          network_latency: latency,
          failed_logins: failedLogins,
          suspicious_ip: suspiciousIP
        })
      };

      return metrics;
    } catch (error) {
      console.error('Error getting current metrics:', error);
      throw error;
    }
  }

  calculateSeverity(metrics) {
    const { cpu_usage, memory_usage, network_latency, failed_logins, suspicious_ip } = metrics;
    
    if (failed_logins >= 5 || suspicious_ip >= 1 || cpu_usage > 95 || memory_usage > 90) {
      return 'Critical';
    } else if (failed_logins >= 3 || cpu_usage > 85 || memory_usage > 80 || network_latency > 300) {
      return 'High';
    } else if (failed_logins >= 1 || cpu_usage > 70 || memory_usage > 60 || network_latency > 200) {
      return 'Medium';
    } else {
      return 'Low';
    }
  }

  async startMonitoring(duration = 10, broadcastCallback) {
    if (this.isMonitoring) {
      return;
    }

    this.isMonitoring = true;
    const startTime = Date.now();
    const endTime = startTime + (duration * 1000);

    console.log(`🔄 Starting real-time monitoring for ${duration} seconds`);

    this.monitoringInterval = setInterval(async () => {
      if (Date.now() >= endTime) {
        this.stopMonitoring();
        return;
      }

      try {
        const metrics = await this.getCurrentMetrics();
        this.metricsHistory.push(metrics);
        
        // Keep only last 100 metrics
        if (this.metricsHistory.length > 100) {
          this.metricsHistory = this.metricsHistory.slice(-100);
        }

        // Create security event if severity is high
        if (metrics.severity === 'Critical' || metrics.severity === 'High') {
          const event = {
            id: Date.now(),
            timestamp: metrics.timestamp,
            severity: metrics.severity,
            source_ip: this.generateRandomIP(),
            dest_ip: this.generateRandomIP(),
            port: this.getRandomPort(),
            protocol: this.getRandomProtocol(),
            action: metrics.suspicious_ip > 0 || metrics.failed_logins > 3 ? 'DROP' : 'ALLOW',
            status: metrics.severity === 'Critical' ? 'Resolved' : 'Monitoring',
            details: {
              cpu: metrics.cpu_usage,
              memory: metrics.memory_usage,
              latency: metrics.network_latency,
              failed_logins: metrics.failed_logins,
              suspicious_ip: metrics.suspicious_ip
            }
          };
          
          this.securityEvents.push(event);
          
          // Keep only last 50 events
          if (this.securityEvents.length > 50) {
            this.securityEvents = this.securityEvents.slice(-50);
          }
        }

        // Broadcast to connected clients
        if (broadcastCallback) {
          broadcastCallback({
            type: 'metrics_update',
            data: metrics,
            history: this.metricsHistory.slice(-20), // Last 20 metrics
            events: this.securityEvents.slice(-10) // Last 10 events
          });
        }

      } catch (error) {
        console.error('Error in monitoring loop:', error);
      }
    }, 1000); // Update every second
  }

  stopMonitoring() {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    this.isMonitoring = false;
    console.log('⏹️ Monitoring stopped');
  }

  getSecurityEvents() {
    return {
      events: this.securityEvents,
      summary: {
        total: this.securityEvents.length,
        critical: this.securityEvents.filter(e => e.severity === 'Critical').length,
        high: this.securityEvents.filter(e => e.severity === 'High').length,
        medium: this.securityEvents.filter(e => e.severity === 'Medium').length,
        low: this.securityEvents.filter(e => e.severity === 'Low').length
      }
    };
  }

  getMetricsHistory() {
    return this.metricsHistory;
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

export default new SystemMonitor();
