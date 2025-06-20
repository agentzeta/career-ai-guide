
import React from 'react';
import { Trophy, Github, Code, Database } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import MultiEntryField from './MultiEntryField';

interface ExperienceSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  formData,
  onInputChange
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
          <Trophy className="w-5 h-5 text-orange-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Experience & Achievements</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <MultiEntryField
          label="Projects"
          value={formData.projectsList || ['']}
          onChange={(value) => onInputChange('projectsList', value)}
          placeholder="Describe a significant project..."
          type="textarea"
          rows={4}
        />
        
        <MultiEntryField
          label="Achievements"
          value={formData.achievementsList || ['']}
          onChange={(value) => onInputChange('achievementsList', value)}
          placeholder="List an achievement or award..."
          type="textarea"
          rows={4}
        />
        
        <MultiEntryField
          label="Hackathons"
          value={formData.hackathonsList || ['']}
          onChange={(value) => onInputChange('hackathonsList', value)}
          placeholder="Hackathon you've participated in..."
          type="textarea"
          rows={3}
        />
        
        <MultiEntryField
          label="Extra-curriculars"
          value={formData.extracurricularsList || ['']}
          onChange={(value) => onInputChange('extracurricularsList', value)}
          placeholder="Clubs, societies, volunteer work..."
          type="textarea"
          rows={3}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="github" className="text-sm font-medium text-gray-700 flex items-center">
            <Github className="w-4 h-4 mr-2" />
            GitHub Profile
          </Label>
          <Input
            id="github"
            value={formData.github || ''}
            onChange={(e) => onInputChange('github', e.target.value)}
            className="mt-1"
            placeholder="https://github.com/yourusername"
          />
        </div>

        <div>
          <Label htmlFor="leetcode" className="text-sm font-medium text-gray-700 flex items-center">
            <Code className="w-4 h-4 mr-2" />
            LeetCode Profile (Optional)
          </Label>
          <Input
            id="leetcode"
            value={formData.leetcode || ''}
            onChange={(e) => onInputChange('leetcode', e.target.value)}
            className="mt-1"
            placeholder="https://leetcode.com/yourusername"
          />
        </div>

        <div>
          <Label htmlFor="kaggle" className="text-sm font-medium text-gray-700 flex items-center">
            <Database className="w-4 h-4 mr-2" />
            Kaggle Profile (Optional)
          </Label>
          <Input
            id="kaggle"
            value={formData.kaggle || ''}
            onChange={(e) => onInputChange('kaggle', e.target.value)}
            className="mt-1"
            placeholder="https://kaggle.com/yourusername"
          />
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
