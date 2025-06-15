
import React from 'react';
import { Code } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SkillsSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  onSkillToggle: (skill: string) => void;
  availableSkills: string[];
}

const SkillsSection: React.FC<SkillsSectionProps> = ({
  formData,
  onInputChange,
  onSkillToggle,
  availableSkills
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
          <Code className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Skills & Expertise</h3>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700 mb-3 block">Select Your Skills</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {availableSkills.map(skill => (
            <div
              key={skill}
              onClick={() => onSkillToggle(skill)}
              className={`cursor-pointer p-3 rounded-lg border-2 transition-all text-center text-sm font-medium ${
                formData.selectedSkills.includes(skill)
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="customSkills" className="text-sm font-medium text-gray-700">Additional Skills (Something Else)</Label>
        <Input
          id="customSkills"
          value={formData.customSkills}
          onChange={(e) => onInputChange('customSkills', e.target.value)}
          className="mt-1"
          placeholder="Enter any additional skills separated by commas"
        />
      </div>
    </div>
  );
};

export default SkillsSection;
