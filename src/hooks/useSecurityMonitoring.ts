import { useEffect } from 'react';
import { checkRateLimit } from '@/lib/security-validation';

interface SecurityEvent {
  type: 'auth_attempt' | 'suspicious_activity' | 'rate_limit_exceeded' | 'validation_failure' | 'xss_attempt';
  details: Record<string, any>;
  timestamp: Date;
  userAgent?: string;
  ip?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export const useSecurityMonitoring = () => {
  const logSecurityEvent = (event: SecurityEvent) => {
    const enhancedEvent = {
      ...event,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      sessionId: sessionStorage.getItem('session_id') || 'unknown'
    };
    
    console.warn('Security Event:', enhancedEvent);
    
    // Store security events locally for analysis
    const existingEvents = JSON.parse(localStorage.getItem('security_events') || '[]');
    existingEvents.push(enhancedEvent);
    
    // Keep only last 100 events
    if (existingEvents.length > 100) {
      existingEvents.splice(0, existingEvents.length - 100);
    }
    
    localStorage.setItem('security_events', JSON.stringify(existingEvents));
    
    // In production, send to security monitoring service
    // await fetch('/api/security/log', { method: 'POST', body: JSON.stringify(enhancedEvent) });
  };

  const detectSuspiciousActivity = () => {
    // Monitor for rapid successive requests with enhanced rate limiting
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      const url = args[0]?.toString() || '';
      
      // Check rate limits
      if (!checkRateLimit('api_requests', 30, 60000)) {
        logSecurityEvent({
          type: 'rate_limit_exceeded',
          details: { url, limit: '30 requests per minute' },
          timestamp: new Date(),
          severity: 'medium'
        });
      }
      
      return originalFetch(...args);
    };

    // Monitor for potential XSS attempts
    const originalSetAttribute = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function(name: string, value: string) {
      if (name.toLowerCase().startsWith('on') || value.includes('javascript:')) {
        logSecurityEvent({
          type: 'xss_attempt',
          details: { attribute: name, value: value.substring(0, 100) },
          timestamp: new Date(),
          severity: 'high'
        });
      }
      return originalSetAttribute.call(this, name, value);
    };
  };

  const monitorConsoleAccess = () => {
    // Monitor for console access and potential security issues
    const originalLog = console.log;
    const originalWarn = console.warn;
    const originalError = console.error;

    console.log = (...args) => {
      // Check for potential password or key exposure
      const message = args.join(' ').toLowerCase();
      if (message.includes('password') || message.includes('key') || message.includes('token')) {
        logSecurityEvent({
          type: 'suspicious_activity',
          details: { action: 'console_sensitive_data', message: message.substring(0, 100) },
          timestamp: new Date(),
          severity: 'medium'
        });
      }
      originalLog(...args);
    };

    console.warn = (...args) => {
      originalWarn(...args);
    };

    console.error = (...args) => {
      // Log errors for security analysis
      const errorMessage = args.join(' ');
      if (errorMessage.includes('CSP') || errorMessage.includes('security')) {
        logSecurityEvent({
          type: 'validation_failure',
          details: { error: errorMessage.substring(0, 200) },
          timestamp: new Date(),
          severity: 'high'
        });
      }
      originalError(...args);
    };
  };

  useEffect(() => {
    detectSuspiciousActivity();
    monitorConsoleAccess();
    
    // Generate session ID for tracking
    if (!sessionStorage.getItem('session_id')) {
      sessionStorage.setItem('session_id', crypto.randomUUID());
    }

    // Monitor for tab visibility changes (potential security concern)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        logSecurityEvent({
          type: 'suspicious_activity',
          details: { action: 'tab_hidden' },
          timestamp: new Date(),
          severity: 'low'
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return { logSecurityEvent };
};
