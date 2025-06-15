
import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface SecurityEvent {
  type: 'auth_attempt' | 'suspicious_activity' | 'rate_limit_exceeded' | 'validation_failure';
  details: Record<string, any>;
  timestamp: Date;
  userAgent?: string;
  ip?: string;
}

export const useSecurityMonitoring = () => {
  const { user } = useAuth();

  const logSecurityEvent = (event: SecurityEvent) => {
    console.log('Security Event:', {
      ...event,
      userId: user?.id,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    });
    
    // In production, send to security monitoring service
    // await fetch('/api/security/log', { method: 'POST', body: JSON.stringify(event) });
  };

  const detectSuspiciousActivity = () => {
    // Monitor for rapid successive requests
    let requestCount = 0;
    const startTime = Date.now();
    
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      requestCount++;
      
      // Alert if more than 50 requests in 60 seconds
      if (requestCount > 50 && (Date.now() - startTime) < 60000) {
        logSecurityEvent({
          type: 'suspicious_activity',
          details: { requestCount, timeWindow: '60s' },
          timestamp: new Date()
        });
      }
      
      return originalFetch(...args);
    };
  };

  useEffect(() => {
    detectSuspiciousActivity();
    
    // Monitor for console access (potential developer tools usage)
    const originalLog = console.log;
    console.log = (...args) => {
      if (args.some(arg => typeof arg === 'string' && arg.includes('password'))) {
        logSecurityEvent({
          type: 'suspicious_activity',
          details: { action: 'console_password_access' },
          timestamp: new Date()
        });
      }
      originalLog(...args);
    };
  }, []);

  return { logSecurityEvent };
};
