
import { useState, useCallback } from 'react';
import { SecurityValidator } from '@/utils/enhancedValidation';
import { useToast } from '@/hooks/use-toast';

interface ValidationResult {
  isValid: boolean;
  sanitized: string;
  errors: string[];
}

export const useSecureInput = () => {
  const { toast } = useToast();
  const [validationResults, setValidationResults] = useState<Record<string, ValidationResult>>({});

  const validateInput = useCallback((
    fieldName: string, 
    value: string, 
    type: 'text' | 'email' | 'url' | 'filename' = 'text'
  ): ValidationResult => {
    const result = SecurityValidator.validateAndSanitize(value, type);
    
    setValidationResults(prev => ({
      ...prev,
      [fieldName]: result
    }));

    if (!result.isValid) {
      toast({
        title: "Input Validation Failed",
        description: `${fieldName}: ${result.errors.join(', ')}`,
        variant: "destructive"
      });
    }

    return result;
  }, [toast]);

  const validateFileUpload = useCallback((file: File): ValidationResult => {
    const result = SecurityValidator.validateFileUpload(file);
    
    if (!result.isValid) {
      toast({
        title: "File Upload Failed",
        description: result.errors.join(', '),
        variant: "destructive"
      });
    }

    // Return a proper ValidationResult with sanitized property
    return {
      isValid: result.isValid,
      sanitized: file.name, // Use filename as sanitized value
      errors: result.errors
    };
  }, [toast]);

  const getFieldValidation = useCallback((fieldName: string) => {
    return validationResults[fieldName];
  }, [validationResults]);

  const isFormValid = useCallback((fieldNames: string[]) => {
    return fieldNames.every(fieldName => 
      validationResults[fieldName]?.isValid !== false
    );
  }, [validationResults]);

  return {
    validateInput,
    validateFileUpload,
    getFieldValidation,
    isFormValid,
    validationResults
  };
};
