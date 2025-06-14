
import React, { createContext, useContext, useEffect } from 'react';
import { getSecurityHeaders, logSecurityEvent } from '@/lib/security';

interface SecurityContextType {
  reportSecurityViolation: (violation: string, details?: any) => void;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const useSecurityContext = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurityContext must be used within a SecurityProvider');
  }
  return context;
};

interface SecurityProviderProps {
  children: React.ReactNode;
}

export const SecurityProvider: React.FC<SecurityProviderProps> = ({ children }) => {
  const reportSecurityViolation = (violation: string, details?: any) => {
    logSecurityEvent('SECURITY_VIOLATION', {
      violation,
      details,
      userAgent: navigator.userAgent,
      url: window.location.href,
      timestamp: new Date().toISOString()
    });
  };

  useEffect(() => {
    // Apply security headers (in a real app, these would be set at server level)
    const headers = getSecurityHeaders();
    
    // Set up security monitoring
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        logSecurityEvent('TAB_FOCUSED', {
          timestamp: new Date().toISOString()
        });
      }
    };

    const handleBeforeUnload = () => {
      logSecurityEvent('PAGE_UNLOAD', {
        timestamp: new Date().toISOString()
      });
    };

    // Monitor for potential security issues
    const handleError = (event: ErrorEvent) => {
      if (event.error && event.error.name === 'SecurityError') {
        reportSecurityViolation('JAVASCRIPT_SECURITY_ERROR', {
          message: event.message,
          filename: event.filename,
          lineno: event.lineno
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('error', handleError);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <SecurityContext.Provider value={{ reportSecurityViolation }}>
      {children}
    </SecurityContext.Provider>
  );
};
