
import React, { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useSecurityEnhanced } from '@/hooks/useSecurityEnhanced';

const SecurityMonitor: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useToast();
  const { reportSecurityIncident } = useSecurityEnhanced();

  useEffect(() => {
    // Check for secure connection
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      toast({
        title: "Insecure Connection",
        description: "Please use HTTPS for secure access to this application.",
        variant: "destructive"
      });
      
      reportSecurityIncident('INSECURE_CONNECTION', {
        protocol: window.location.protocol,
        hostname: window.location.hostname
      });
    }

    // Content Security Policy violation handler
    const handleCSPViolation = (event: SecurityPolicyViolationEvent) => {
      reportSecurityIncident('CSP_VIOLATION', {
        violatedDirective: event.violatedDirective,
        blockedURI: event.blockedURI,
        sourceFile: event.sourceFile,
        lineNumber: event.lineNumber
      });
      
      toast({
        title: "Security Policy Violation",
        description: "A content security policy violation was detected and blocked.",
        variant: "destructive"
      });
    };

    // Add event listeners for security monitoring
    document.addEventListener('securitypolicyviolation', handleCSPViolation);

    // Monitor for suspicious navigation patterns
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(...args) {
      const url = args[2]?.toString();
      if (url && (url.includes('javascript:') || url.includes('data:'))) {
        reportSecurityIncident('SUSPICIOUS_NAVIGATION', { url });
        return;
      }
      return originalPushState.apply(this, args);
    };

    history.replaceState = function(...args) {
      const url = args[2]?.toString();
      if (url && (url.includes('javascript:') || url.includes('data:'))) {
        reportSecurityIncident('SUSPICIOUS_NAVIGATION', { url });
        return;
      }
      return originalReplaceState.apply(this, args);
    };

    // Monitor for console tampering attempts
    const originalConsoleLog = console.log;
    console.log = function(...args) {
      const message = args.join(' ').toLowerCase();
      if (message.includes('password') || message.includes('token') || message.includes('secret')) {
        reportSecurityIncident('SENSITIVE_DATA_LOGGED', {
          message: message.substring(0, 100)
        });
      }
      return originalConsoleLog.apply(this, args);
    };

    // Set up security headers as meta tags (client-side enforcement)
    const securityHeaders = {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    };

    Object.entries(securityHeaders).forEach(([name, content]) => {
      const existingMeta = document.querySelector(`meta[http-equiv="${name}"]`);
      if (!existingMeta) {
        const meta = document.createElement('meta');
        meta.setAttribute('http-equiv', name);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    });

    return () => {
      document.removeEventListener('securitypolicyviolation', handleCSPViolation);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
      console.log = originalConsoleLog;
    };
  }, [toast, reportSecurityIncident]);

  return <>{children}</>;
};

export default SecurityMonitor;
