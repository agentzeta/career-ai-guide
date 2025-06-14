
import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface TellUsMoreFieldProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  id?: string;
}

const TellUsMoreField: React.FC<TellUsMoreFieldProps> = ({
  label = "Tell us more about your situation",
  placeholder = "Share any additional context that might help us provide better recommendations...",
  value,
  onChange,
  id = "tell-us-more"
}) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="min-h-[100px] border-gray-200 focus:border-purple-300 focus:ring-purple-200 bg-purple-50/30"
        rows={4}
      />
      <p className="text-xs text-gray-500">Optional - This helps us personalize your experience</p>
    </div>
  );
};

export default TellUsMoreField;
