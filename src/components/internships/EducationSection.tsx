
import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface EducationSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  educationLevels: string[];
}

const EducationSection: React.FC<EducationSectionProps> = ({
  formData,
  onInputChange,
  educationLevels
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg">
          <GraduationCap className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Education Background</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="highestEducation" className="text-sm font-medium text-gray-700">Highest Education Degree *</Label>
          <Select value={formData.highestEducation} onValueChange={(value) => onInputChange('highestEducation', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select education level" />
            </SelectTrigger>
            <SelectContent>
              {educationLevels.map(level => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="college" className="text-sm font-medium text-gray-700">College/University *</Label>
          <Input
            id="college"
            value={formData.college}
            onChange={(e) => onInputChange('college', e.target.value)}
            className="mt-1"
            placeholder="e.g., Harvard University"
            required
          />
        </div>
        <div>
          <Label htmlFor="expectedGraduation" className="text-sm font-medium text-gray-700">Expected Year of Graduation *</Label>
          <Input
            id="expectedGraduation"
            value={formData.expectedGraduation}
            onChange={(e) => onInputChange('expectedGraduation', e.target.value)}
            className="mt-1"
            placeholder="e.g., 2025"
            required
          />
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
