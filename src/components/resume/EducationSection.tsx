
import React from 'react';
import { GraduationCap, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface EducationSectionProps {
  education: any[];
  onUpdate: (education: any[]) => void;
}

const EducationSection: React.FC<EducationSectionProps> = ({ education, onUpdate }) => {
  const addEducation = () => {
    const newEducation = [...education, {
      degree: '',
      school: '',
      location: '',
      graduationDate: '',
      gpa: ''
    }];
    onUpdate(newEducation);
  };

  const removeEducation = (index: number) => {
    const newEducation = education.filter((_, i) => i !== index);
    onUpdate(newEducation);
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const newEducation = [...education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    onUpdate(newEducation);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
          <GraduationCap className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Education</h3>
      </div>

      {education.map((edu, index) => (
        <Card key={index} className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-700">Education {index + 1}</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeEducation(index)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Degree</Label>
              <Input
                value={edu.degree || ''}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                placeholder="Bachelor of Science in Computer Science"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">School</Label>
              <Input
                value={edu.school || ''}
                onChange={(e) => updateEducation(index, 'school', e.target.value)}
                placeholder="University Name"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Location</Label>
              <Input
                value={edu.location || ''}
                onChange={(e) => updateEducation(index, 'location', e.target.value)}
                placeholder="City, State"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Graduation Date</Label>
              <Input
                type="date"
                value={edu.graduationDate || ''}
                onChange={(e) => updateEducation(index, 'graduationDate', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">GPA (Optional)</Label>
              <Input
                value={edu.gpa || ''}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                placeholder="3.8"
                className="mt-1"
              />
            </div>
          </div>
        </Card>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addEducation}
        className="w-full border-dashed border-2"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Education
      </Button>
    </div>
  );
};

export default EducationSection;
