
import { z } from 'zod';
import { secureEmailSchema, securePasswordSchema, secureNameSchema, sanitizeInput } from './security';

// Enhanced form validation schemas
export const secureAuthSchema = z.object({
  email: secureEmailSchema,
  password: securePasswordSchema
});

export const secureProfileSchema = z.object({
  full_name: secureNameSchema.optional(),
  email: secureEmailSchema.optional()
});

// Form validation with sanitization
export const validateAndSanitizeAuthForm = (data: { email: string; password: string }) => {
  const sanitized = {
    email: sanitizeInput(data.email.toLowerCase()),
    password: data.password // Don't sanitize passwords as it might break valid passwords
  };
  
  return secureAuthSchema.parse(sanitized);
};

export const validateAndSanitizeProfileForm = (data: { full_name?: string; email?: string }) => {
  const sanitized = {
    ...(data.full_name && { full_name: sanitizeInput(data.full_name) }),
    ...(data.email && { email: sanitizeInput(data.email.toLowerCase()) })
  };
  
  return secureProfileSchema.parse(sanitized);
};

// Input length validation utilities
export const validateInputLength = (input: string, maxLength: number, fieldName: string) => {
  if (input.length > maxLength) {
    throw new Error(`${fieldName} must be less than ${maxLength} characters`);
  }
  return true;
};

export const sanitizeAndValidateTextInput = (input: string, maxLength: number = 1000) => {
  const sanitized = sanitizeInput(input);
  validateInputLength(sanitized, maxLength, 'Input');
  return sanitized;
};
