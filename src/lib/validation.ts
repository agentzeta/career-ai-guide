
import { z } from 'zod';

// Auth validation schemas
export const signUpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  fullName: z.string().min(1, 'Full name is required').max(100, 'Full name is too long'),
});

export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Onboarding validation schemas
export const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required').max(100, 'Name is too long'),
  currentRole: z.string().min(1, 'Current role is required').max(100, 'Role is too long'),
  experienceLevel: z.string().min(1, 'Experience level is required'),
  location: z.string().max(100, 'Location is too long'),
  education: z.string().max(200, 'Education description is too long'),
});

export const careerGoalsSchema = z.object({
  targetRole: z.string().min(1, 'Target role is required').max(100, 'Target role is too long'),
  targetCompany: z.string().max(100, 'Company name is too long'),
  timeline: z.string().min(1, 'Timeline is required'),
  specificGoals: z.array(z.string().max(200, 'Goal description is too long')),
});

// Content sanitization function
export const sanitizeContent = (content: string): string => {
  return content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/javascript:/gi, '') // Remove javascript: protocols
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .trim();
};

// XSS protection for display content
export const escapeHtml = (unsafe: string): string => {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type CareerGoalsInput = z.infer<typeof careerGoalsSchema>;
