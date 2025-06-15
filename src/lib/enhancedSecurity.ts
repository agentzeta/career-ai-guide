import { z } from 'zod';

// Enhanced Content Security Policy
export const getEnhancedSecurityHeaders = (): Record<string, string> => {
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'wasm-unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https: blob:",
      "media-src 'self' blob:",
      "connect-src 'self' https: wss:",
      "worker-src 'self' blob:",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join('; '),
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'X-XSS-Protection': '1; mode=block',
    'Cross-Origin-Embedder-Policy': 'require-corp',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-site'
  };
};

// Enhanced form validation schemas
export const enhancedValidationSchemas = {
  secureEmail: z
    .string()
    .email("Invalid email format")
    .min(1, "Email is required")
    .max(254, "Email must be less than 254 characters")
    .refine(email => !/<script|javascript:|on\w+=/i.test(email), "Invalid characters in email"),

  securePassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be less than 128 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
           "Password must contain uppercase, lowercase, number, and special character"),

  secureName: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes")
    .refine(name => !/<script|javascript:|on\w+=/i.test(name), "Invalid characters in name"),

  secureText: z
    .string()
    .max(10000, "Text is too long")
    .refine(text => !/<script|javascript:|on\w+=/i.test(text), "Invalid content detected"),

  secureUrl: z
    .string()
    .url("Invalid URL format")
    .max(2048, "URL is too long")
    .refine(url => {
      try {
        const parsed = new URL(url);
        return ['http:', 'https:'].includes(parsed.protocol);
      } catch {
        return false;
      }
    }, "Only HTTP and HTTPS URLs are allowed")
};

// Security audit logger
export class SecurityAuditLogger {
  private static events: any[] = [];
  private static readonly MAX_EVENTS = 1000;

  static log(event: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    details: any;
    timestamp?: Date;
    userId?: string;
  }) {
    const auditEvent = {
      ...event,
      timestamp: event.timestamp || new Date(),
      sessionId: this.getSessionId(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    this.events.push(auditEvent);
    
    // Keep only recent events
    if (this.events.length > this.MAX_EVENTS) {
      this.events = this.events.slice(-this.MAX_EVENTS);
    }

    // Store in localStorage for persistence
    try {
      localStorage.setItem('security_audit_log', JSON.stringify(this.events.slice(-100)));
    } catch (e) {
      console.warn('Failed to persist security audit log');
    }

    // Log to console for debugging
    console.log(`[SECURITY AUDIT] ${auditEvent.severity.toUpperCase()}: ${auditEvent.type}`, auditEvent);

    // In production, send critical events to monitoring service
    if (event.severity === 'critical') {
      this.sendToMonitoringService(auditEvent);
    }
  }

  static getEvents(severity?: string): any[] {
    return severity ? this.events.filter(e => e.severity === severity) : this.events;
  }

  private static getSessionId(): string {
    let sessionId = sessionStorage.getItem('security_session_id');
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem('security_session_id', sessionId);
    }
    return sessionId;
  }

  private static async sendToMonitoringService(event: any) {
    // In production, implement actual monitoring service integration
    try {
      await fetch('/api/security/alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (e) {
      console.warn('Failed to send security alert to monitoring service');
    }
  }
}

// Enhanced rate limiting with IP tracking
export class EnhancedRateLimiter {
  private attempts: Map<string, {
    count: number;
    firstAttempt: number;
    lastAttempt: number;
    blocked: boolean;
    blockUntil?: number;
  }> = new Map();

  constructor(
    private maxAttempts: number = 5,
    private windowMs: number = 15 * 60 * 1000,
    private blockDuration: number = 60 * 60 * 1000
  ) {}

  isBlocked(identifier: string): boolean {
    const attempt = this.attempts.get(identifier);
    if (!attempt?.blocked) return false;

    if (attempt.blockUntil && Date.now() > attempt.blockUntil) {
      // Unblock and reset
      this.attempts.delete(identifier);
      return false;
    }

    return true;
  }

  recordAttempt(identifier: string): {
    allowed: boolean;
    remainingAttempts: number;
    resetTime?: number;
  } {
    if (this.isBlocked(identifier)) {
      const attempt = this.attempts.get(identifier);
      return {
        allowed: false,
        remainingAttempts: 0,
        resetTime: attempt?.blockUntil
      };
    }

    const now = Date.now();
    const attempt = this.attempts.get(identifier);

    if (!attempt || (now - attempt.firstAttempt) > this.windowMs) {
      // Reset window
      this.attempts.set(identifier, {
        count: 1,
        firstAttempt: now,
        lastAttempt: now,
        blocked: false
      });
      return {
        allowed: true,
        remainingAttempts: this.maxAttempts - 1
      };
    }

    // Increment attempt
    attempt.count++;
    attempt.lastAttempt = now;

    if (attempt.count >= this.maxAttempts) {
      attempt.blocked = true;
      attempt.blockUntil = now + this.blockDuration;
      
      SecurityAuditLogger.log({
        type: 'RATE_LIMIT_EXCEEDED',
        severity: 'high',
        details: { identifier, attempts: attempt.count }
      });

      return {
        allowed: false,
        remainingAttempts: 0,
        resetTime: attempt.blockUntil
      };
    }

    return {
      allowed: true,
      remainingAttempts: this.maxAttempts - attempt.count
    };
  }

  reset(identifier: string): void {
    this.attempts.delete(identifier);
  }
}
