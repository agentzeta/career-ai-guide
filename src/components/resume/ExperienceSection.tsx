
import React from 'react';
import { Briefcase, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ExperienceSectionProps {
  experience: any[];
  onUpdate: (experience: any[]) => void;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience, onUpdate }) => {
  const addExperience = () => {
    const newExperience = [...experience, {
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    }];
    onUpdate(newExperience);
  };

  const removeExperience = (index: number) => {
    const newExperience = experience.filter((_, i) => i !== index);
    onUpdate(newExperience);
  };

  const updateExperience = (index: number, field: string, value: any) => {
    const newExperience = [...experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    onUpdate(newExperience);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
          <Briefcase className="w-5 h-5 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Work Experience</h3>
      </div>

      {experience.map((exp, index) => (
        <Card key={index} className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-700">Experience {index + 1}</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeExperience(index)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Job Title</Label>
              <Input
                value={exp.title || ''}
                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                placeholder="Software Engineer"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Company</Label>
              <Input
                value={exp.company || ''}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                placeholder="Tech Company Inc."
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Location</Label>
              <Input
                value={exp.location || ''}
                onChange={(e) => updateExperience(index, 'location', e.target.value)}
                placeholder="New York, NY"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-sm font-medium text-gray-700">Start Date</Label>
                <Input
                  type="date"
                  value={exp.startDate || ''}
                  onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">End Date</Label>
                <Input
                  type="date"
                  value={exp.endDate || ''}
                  onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                  className="mt-1"
                  disabled={exp.current}
                />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <Label className="text-sm font-medium text-gray-700">Description</Label>
            <Textarea
              value={exp.description || ''}
              onChange={(e) => updateExperience(index, 'description', e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              className="mt-1"
              rows={4}
            />
          </div>
        </Card>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addExperience}
        className="w-full border-dashed border-2"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Experience
      </Button>
    </div>
  );
};

export default ExperienceSection;
