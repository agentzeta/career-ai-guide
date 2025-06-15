
import { z } from 'zod';

// Enhanced content sanitization function
export const sanitizeContent = (content: string): string => {
  if (!content) return '';
  
  return content
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .replace(/data:(?!image\/)/gi, '') // Remove non-image data URLs
    .trim()
    .slice(0, 10000); // Limit length for security
};

// Enhanced validation schemas with security considerations
export const signUpSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .max(254, 'Email address is too long')
    .refine((email) => {
      // Additional security check for suspicious patterns
      const suspiciousPattern = /[<>'"]/;
      return !suspiciousPattern.test(email);
    }, 'Invalid email format'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password is too long')
    .refine((password) => {
      // Enhanced password complexity requirements
      const hasUppercase = /[A-Z]/.test(password);
      const hasLowercase = /[a-z]/.test(password);
      const hasNumbers = /\d/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      return hasUppercase && hasLowercase && hasNumbers && hasSpecialChar;
    }, 'Password must contain uppercase, lowercase, numbers, and special characters'),
  fullName: z.string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name is too long')
    .refine((name) => {
      // Check for potential script injection
      const scriptPattern = /<script|javascript:|on\w+=/i;
      return !scriptPattern.test(name);
    }, 'Invalid characters in name')
});

export const signInSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .max(254, 'Email address is too long'),
  password: z.string()
    .min(1, 'Password is required')
    .max(128, 'Password is too long')
});

// File upload validation schema
export const fileUploadSchema = z.object({
  file: z.instanceof(File)
    .refine((file) => file.size <= 10 * 1024 * 1024, 'File size must be less than 10MB')
    .refine((file) => {
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
        'image/gif',
        'video/mp4',
        'video/webm'
      ];
      return allowedTypes.includes(file.type);
    }, 'File type not supported'),
  filename: z.string()
    .max(255, 'Filename is too long')
    .refine((name) => {
      // Security check for malicious filenames
      const dangerousPattern = /[<>:"/\\|?*\x00-\x1f]/;
      return !dangerousPattern.test(name);
    }, 'Invalid filename')
});

// Form data validation
export const secureFormDataSchema = z.object({
  textField: z.string()
    .max(5000, 'Text is too long')
    .refine((text) => {
      // XSS protection
      const xssPattern = /<script|javascript:|on\w+=/i;
      return !xssPattern.test(text);
    }, 'Invalid content detected'),
  selectField: z.string()
    .refine((value) => {
      // Ensure only expected values
      const allowedValues = ['option1', 'option2', 'option3'];
      return allowedValues.includes(value);
    }, 'Invalid selection')
});
