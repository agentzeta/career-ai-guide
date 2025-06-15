
import React from 'react';
import { Trophy, Github } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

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
        <div>
          <Label htmlFor="projects" className="text-sm font-medium text-gray-700">Projects</Label>
          <Textarea
            id="projects"
            value={formData.projects}
            onChange={(e) => onInputChange('projects', e.target.value)}
            className="mt-1"
            placeholder="Describe your significant projects..."
            rows={4}
          />
        </div>
        <div>
          <Label htmlFor="achievements" className="text-sm font-medium text-gray-700">Achievements</Label>
          <Textarea
            id="achievements"
            value={formData.achievements}
            onChange={(e) => onInputChange('achievements', e.target.value)}
            className="mt-1"
            placeholder="List your achievements and awards..."
            rows={4}
          />
        </div>
        <div>
          <Label htmlFor="hackathons" className="text-sm font-medium text-gray-700">Hackathons</Label>
          <Textarea
            id="hackathons"
            value={formData.hackathons}
            onChange={(e) => onInputChange('hackathons', e.target.value)}
            className="mt-1"
            placeholder="Hackathons you've participated in..."
            rows={3}
          />
        </div>
        <div>
          <Label htmlFor="extracurriculars" className="text-sm font-medium text-gray-700">Extra-curriculars</Label>
          <Textarea
            id="extracurriculars"
            value={formData.extracurriculars}
            onChange={(e) => onInputChange('extracurriculars', e.target.value)}
            className="mt-1"
            placeholder="Clubs, societies, volunteer work..."
            rows={3}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="github" className="text-sm font-medium text-gray-700 flex items-center">
          <Github className="w-4 h-4 mr-2" />
          GitHub Profile
        </Label>
        <Input
          id="github"
          value={formData.github}
          onChange={(e) => onInputChange('github', e.target.value)}
          className="mt-1"
          placeholder="https://github.com/yourusername"
        />
      </div>
    </div>
  );
};

export default ExperienceSection;
