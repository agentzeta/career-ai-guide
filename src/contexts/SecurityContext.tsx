
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSecurityMonitoring } from '@/hooks/useSecurityMonitoring';
import { getEnhancedSecurityHeaders, SecurityAuditLogger } from '@/lib/enhancedSecurity';

interface SecurityContextType {
  isSecureConnection: boolean;
  securityHeaders: Record<string, string>;
  reportSecurityIssue: (issue: string, details?: any) => void;
  auditLog: (event: any) => void;
  getSecurityStatus: () => {
    connectionSecure: boolean;
    headersApplied: boolean;
    monitoringActive: boolean;
  };
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const useSecurityContext = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurityContext must be used within SecurityProvider');
  }
  return context;
};

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSecureConnection, setIsSecureConnection] = useState(false);
  const [headersApplied, setHeadersApplied] = useState(false);
  const { logSecurityEvent } = useSecurityMonitoring();
  const securityHeaders = getEnhancedSecurityHeaders();

  useEffect(() => {
    // Check if connection is secure
    const isSecure = window.location.protocol === 'https:' || window.location.hostname === 'localhost';
    setIsSecureConnection(isSecure);
    
    if (!isSecure) {
      SecurityAuditLogger.log({
        type: 'INSECURE_CONNECTION',
        severity: 'high',
        details: { protocol: window.location.protocol, hostname: window.location.hostname }
      });
    }

    // Apply security headers as meta tags (client-side enforcement)
    try {
      Object.entries(securityHeaders).forEach(([name, content]) => {
        const existingMeta = document.querySelector(`meta[http-equiv="${name}"]`);
        if (!existingMeta) {
          const meta = document.createElement('meta');
          meta.setAttribute('http-equiv', name);
          meta.setAttribute('content', content);
          document.head.appendChild(meta);
        }
      });
      setHeadersApplied(true);
    } catch (error) {
      SecurityAuditLogger.log({
        type: 'HEADER_APPLICATION_FAILED',
        severity: 'medium',
        details: { error: error instanceof Error ? error.message : 'Unknown error' }
      });
    }

    // Enhanced security monitoring
    const handleSecurityViolation = (event: SecurityPolicyViolationEvent) => {
      SecurityAuditLogger.log({
        type: 'CSP_VIOLATION',
        severity: 'high',
        details: {
          violatedDirective: event.violatedDirective,
          blockedURI: event.blockedURI,
          originalPolicy: event.originalPolicy,
          effectiveDirective: event.effectiveDirective
        }
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        SecurityAuditLogger.log({
          type: 'TAB_HIDDEN',
          severity: 'low',
          details: { timestamp: new Date().toISOString() }
        });
      }
    };

    // Add event listeners
    document.addEventListener('securitypolicyviolation', handleSecurityViolation);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initialize security session
    SecurityAuditLogger.log({
      type: 'SECURITY_SESSION_INITIALIZED',
      severity: 'low',
      details: {
        userAgent: navigator.userAgent,
        isSecureConnection: isSecure,
        timestamp: new Date().toISOString()
      }
    });

    return () => {
      document.removeEventListener('securitypolicyviolation', handleSecurityViolation);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const reportSecurityIssue = (issue: string, details?: any) => {
    logSecurityEvent({
      type: 'suspicious_activity',
      details: { issue, ...details },
      timestamp: new Date(),
      severity: 'medium'
    });

    SecurityAuditLogger.log({
      type: 'SECURITY_ISSUE_REPORTED',
      severity: 'medium',
      details: { issue, ...details }
    });
  };

  const auditLog = (event: any) => {
    SecurityAuditLogger.log(event);
  };

  const getSecurityStatus = () => ({
    connectionSecure: isSecureConnection,
    headersApplied,
    monitoringActive: true
  });

  return (
    <SecurityContext.Provider value={{
      isSecureConnection,
      securityHeaders,
      reportSecurityIssue,
      auditLog,
      getSecurityStatus
    }}>
      {children}
    </SecurityContext.Provider>
  );
};
