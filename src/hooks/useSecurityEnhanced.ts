
import { useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { SecurityValidator, RateLimiter } from '@/utils/enhancedValidation';
import { useSecurityMonitoring } from './useSecurityMonitoring';

const globalRateLimiter = new RateLimiter(10, 60000); // 10 requests per minute

export const useSecurityEnhanced = () => {
  const { toast } = useToast();
  const { logSecurityEvent } = useSecurityMonitoring();

  const getClientIdentifier = useCallback(() => {
    return `${navigator.userAgent}_${window.location.hostname}`;
  }, []);

  const validateInput = useCallback((input: string, type: 'text' | 'email' | 'url' | 'filename' = 'text') => {
    const result = SecurityValidator.validateAndSanitize(input, type);
    
    if (!result.isValid) {
      logSecurityEvent({
        type: 'validation_failure',
        details: { 
          inputType: type,
          errors: result.errors,
          inputLength: input.length
        },
        timestamp: new Date(),
        severity: 'medium'
      });

      toast({
        title: "Input Validation Failed",
        description: "The provided input contains invalid or potentially harmful content.",
        variant: "destructive"
      });
    }

    return result;
  }, [logSecurityEvent, toast]);

  const validateFileUpload = useCallback((file: File) => {
    const result = SecurityValidator.validateFileUpload(file);
    
    if (!result.isValid) {
      logSecurityEvent({
        type: 'validation_failure',
        details: { 
          fileType: file.type,
          fileSize: file.size,
          fileName: file.name,
          errors: result.errors
        },
        timestamp: new Date(),
        severity: 'medium'
      });

      toast({
        title: "File Upload Failed",
        description: result.errors.join(', '),
        variant: "destructive"
      });
    }

    return result;
  }, [logSecurityEvent, toast]);

  const checkRateLimit = useCallback((action: string = 'general') => {
    const identifier = `${getClientIdentifier()}_${action}`;
    
    if (globalRateLimiter.isRateLimited(identifier)) {
      logSecurityEvent({
        type: 'rate_limit_exceeded',
        details: { 
          action,
          identifier,
          remainingAttempts: globalRateLimiter.getRemainingAttempts(identifier)
        },
        timestamp: new Date(),
        severity: 'high'
      });

      toast({
        title: "Rate Limit Exceeded",
        description: "Too many requests. Please wait before trying again.",
        variant: "destructive"
      });

      return false;
    }

    return true;
  }, [getClientIdentifier, logSecurityEvent, toast]);

  const sanitizeHtml = useCallback((input: string) => {
    return SecurityValidator.sanitizeHtml(input);
  }, []);

  const reportSecurityIncident = useCallback((incident: string, details?: any) => {
    logSecurityEvent({
      type: 'suspicious_activity',
      details: { incident, ...details },
      timestamp: new Date(),
      severity: 'critical'
    });

    // In production, you might want to send this to a security monitoring service
    console.warn('[SECURITY INCIDENT]', incident, details);
  }, [logSecurityEvent]);

  useEffect(() => {
    // Enhanced security monitoring
    const handleSecurityError = (event: ErrorEvent) => {
      if (event.error?.name === 'SecurityError' || event.message?.includes('CSP')) {
        reportSecurityIncident('SECURITY_ERROR', {
          message: event.message,
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        });
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason?.message?.includes('security') || event.reason?.message?.includes('CSP')) {
        reportSecurityIncident('UNHANDLED_SECURITY_REJECTION', {
          reason: event.reason?.message || 'Unknown security rejection'
        });
      }
    };

    window.addEventListener('error', handleSecurityError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleSecurityError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [reportSecurityIncident]);

  return {
    validateInput,
    validateFileUpload,
    checkRateLimit,
    sanitizeHtml,
    reportSecurityIncident
  };
};
