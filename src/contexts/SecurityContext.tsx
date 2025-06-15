
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSecurityMonitoring } from '@/hooks/useSecurityMonitoring';
import { getSecurityHeaders } from '@/lib/security-validation';

interface SecurityContextType {
  isSecureConnection: boolean;
  securityHeaders: Record<string, string>;
  reportSecurityIssue: (issue: string, details?: any) => void;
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
  const { logSecurityEvent } = useSecurityMonitoring();
  const securityHeaders = getSecurityHeaders();

  useEffect(() => {
    // Check if connection is secure
    setIsSecureConnection(window.location.protocol === 'https:' || window.location.hostname === 'localhost');
    
    // Apply security headers meta tags
    Object.entries(securityHeaders).forEach(([name, content]) => {
      const existingMeta = document.querySelector(`meta[http-equiv="${name}"]`);
      if (!existingMeta) {
        const meta = document.createElement('meta');
        meta.setAttribute('http-equiv', name);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    });
  }, []);

  const reportSecurityIssue = (issue: string, details?: any) => {
    logSecurityEvent({
      type: 'suspicious_activity',
      details: { issue, ...details },
      timestamp: new Date(),
      severity: 'medium'
    });
  };

  return (
    <SecurityContext.Provider value={{
      isSecureConnection,
      securityHeaders,
      reportSecurityIssue
    }}>
      {children}
    </SecurityContext.Provider>
  );
};
