
import { z } from 'zod';

// Enhanced validation schemas for security
export const secureTextSchema = z.string()
  .min(1, 'Field is required')
  .max(1000, 'Text too long')
  .refine((text) => {
    // Check for potential XSS patterns
    const xssPattern = /<script|javascript:|on\w+=/i;
    return !xssPattern.test(text);
  }, 'Invalid characters detected');

export const secureEmailSchema = z.string()
  .email('Invalid email format')
  .max(254, 'Email too long')
  .refine((email) => {
    // Additional email security checks
    const suspiciousPattern = /[<>'"]/;
    return !suspiciousPattern.test(email);
  }, 'Invalid email format');

export const securePasswordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password too long')
  .refine((password) => {
    // Check for password complexity
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);
  }, 'Password must contain uppercase, lowercase, and numbers');

export const secureFileSchema = z.object({
  name: z.string().max(255, 'Filename too long'),
  size: z.number().max(10 * 1024 * 1024, 'File too large (max 10MB)'),
  type: z.string().refine((type) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'video/mp4',
      'video/webm'
    ];
    return allowedTypes.includes(type);
  }, 'File type not allowed')
});

// Content sanitization function
export const sanitizeContent = (content: string): string => {
  if (!content) return '';
  
  return content
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim()
    .slice(0, 10000); // Limit length
};

// Rate limiting helper
export const createRateLimiter = (windowMs: number, maxRequests: number) => {
  const requests = new Map<string, { count: number; resetTime: number }>();
  
  return (identifier: string): boolean => {
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Clean up old entries
    for (const [key, value] of requests.entries()) {
      if (value.resetTime < windowStart) {
        requests.delete(key);
      }
    }
    
    const current = requests.get(identifier);
    if (!current || current.resetTime < windowStart) {
      requests.set(identifier, { count: 1, resetTime: now + windowMs });
      return true;
    }
    
    if (current.count >= maxRequests) {
      return false;
    }
    
    current.count++;
    return true;
  };
};

// Security headers helper
export const getSecurityHeaders = () => ({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co;"
});
