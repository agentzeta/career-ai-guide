
import { z } from 'zod';

// Enhanced input validation with security focus
export class SecurityValidator {
  private static readonly MAX_INPUT_LENGTH = 10000;
  private static readonly XSS_PATTERNS = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
    /<link/gi,
    /data:(?!image\/)/gi,
    /vbscript:/gi,
    /expression\s*\(/gi
  ];

  private static readonly SQL_INJECTION_PATTERNS = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION)\b)/gi,
    /(--|\#|\/\*|\*\/)/g,
    /(\b(OR|AND)\s+\d+\s*=\s*\d+)/gi,
    /('|\")(\s*)(;|\||&)/g
  ];

  static validateAndSanitize(input: string, type: 'text' | 'email' | 'url' | 'filename' = 'text'): {
    isValid: boolean;
    sanitized: string;
    errors: string[];
  } {
    const errors: string[] = [];
    
    if (!input || typeof input !== 'string') {
      return { isValid: false, sanitized: '', errors: ['Input is required and must be a string'] };
    }

    // Length validation
    if (input.length > this.MAX_INPUT_LENGTH) {
      errors.push(`Input exceeds maximum length of ${this.MAX_INPUT_LENGTH} characters`);
    }

    // XSS detection
    if (this.XSS_PATTERNS.some(pattern => pattern.test(input))) {
      errors.push('Potential XSS content detected');
    }

    // SQL injection detection
    if (this.SQL_INJECTION_PATTERNS.some(pattern => pattern.test(input))) {
      errors.push('Potential SQL injection content detected');
    }

    // Sanitize input
    let sanitized = input
      .replace(/[<>]/g, '') // Remove basic HTML chars
      .replace(/javascript:/gi, '') // Remove javascript: protocol
      .replace(/on\w+=/gi, '') // Remove event handlers
      .replace(/data:(?!image\/)/gi, '') // Remove non-image data URLs
      .trim();

    // Type-specific validation
    switch (type) {
      case 'email':
        const emailSchema = z.string().email();
        try {
          emailSchema.parse(sanitized);
        } catch {
          errors.push('Invalid email format');
        }
        break;
      
      case 'url':
        try {
          new URL(sanitized);
        } catch {
          errors.push('Invalid URL format');
        }
        break;
      
      case 'filename':
        if (/[<>:"/\\|?*\x00-\x1f]/.test(sanitized)) {
          errors.push('Invalid characters in filename');
          sanitized = sanitized.replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
        }
        break;
    }

    return {
      isValid: errors.length === 0,
      sanitized,
      errors
    };
  }

  static validateFileUpload(file: File): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    
    const ALLOWED_TYPES = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'video/mp4',
      'video/webm',
      'text/plain'
    ];

    // File size validation
    if (file.size > MAX_FILE_SIZE) {
      errors.push(`File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB`);
    }

    // File type validation
    if (!ALLOWED_TYPES.includes(file.type)) {
      errors.push('File type not supported');
    }

    // Filename validation
    const filenameValidation = this.validateAndSanitize(file.name, 'filename');
    if (!filenameValidation.isValid) {
      errors.push(...filenameValidation.errors);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static sanitizeHtml(input: string): string {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }

  static validateAPIKey(provider: string, key: string): boolean {
    if (!key || typeof key !== 'string') return false;
    
    const validation = this.validateAndSanitize(key);
    if (!validation.isValid) return false;

    // Provider-specific patterns
    const patterns: Record<string, RegExp> = {
      openai: /^sk-[a-zA-Z0-9-_]{20,}$/,
      anthropic: /^sk-ant-[a-zA-Z0-9-_]{20,}$/,
      gemini: /^AIza[a-zA-Z0-9-_]{35}$/,
      perplexity: /^pplx-[a-zA-Z0-9-_]{20,}$/
    };

    const pattern = patterns[provider];
    return pattern ? pattern.test(key) : key.length >= 20;
  }
}

// Rate limiting class
export class RateLimiter {
  private attempts: Map<string, { count: number; lastAttempt: number; blocked: boolean }> = new Map();
  private readonly maxAttempts: number;
  private readonly windowMs: number;
  private readonly blockDuration: number;

  constructor(maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000, blockDuration: number = 60 * 60 * 1000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
    this.blockDuration = blockDuration;
  }

  isRateLimited(identifier: string): boolean {
    const now = Date.now();
    const attempts = this.attempts.get(identifier);

    if (!attempts) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now, blocked: false });
      return false;
    }

    // Check if currently blocked
    if (attempts.blocked && (now - attempts.lastAttempt) < this.blockDuration) {
      return true;
    }

    // Reset if window expired
    if (now - attempts.lastAttempt > this.windowMs) {
      this.attempts.set(identifier, { count: 1, lastAttempt: now, blocked: false });
      return false;
    }

    // Increment attempts
    attempts.count++;
    attempts.lastAttempt = now;

    // Block if exceeded
    if (attempts.count >= this.maxAttempts) {
      attempts.blocked = true;
      return true;
    }

    return false;
  }

  reset(identifier: string): void {
    this.attempts.delete(identifier);
  }

  getRemainingAttempts(identifier: string): number {
    const attempts = this.attempts.get(identifier);
    if (!attempts) return this.maxAttempts;
    return Math.max(0, this.maxAttempts - attempts.count);
  }
}
