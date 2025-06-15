
import React from 'react';
import { Briefcase, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface PreviousInternshipsSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const PreviousInternshipsSection: React.FC<PreviousInternshipsSectionProps> = ({
  formData,
  onInputChange
}) => {
  const addInternship = () => {
    const newInternships = [...(formData.previousInternships || []), { company: '', role: '', duration: '' }];
    onInputChange('previousInternships', newInternships);
  };

  const removeInternship = (index: number) => {
    const newInternships = formData.previousInternships.filter((_: any, i: number) => i !== index);
    onInputChange('previousInternships', newInternships);
  };

  const updateInternship = (index: number, field: string, value: string) => {
    const newInternships = [...formData.previousInternships];
    newInternships[index] = { ...newInternships[index], [field]: value };
    onInputChange('previousInternships', newInternships);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg">
          <Briefcase className="w-5 h-5 text-amber-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Previous Internships</h3>
      </div>

      {formData.previousInternships?.map((internship: any, index: number) => (
        <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-medium text-gray-700">Internship {index + 1}</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeInternship(index)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Company</Label>
              <Input
                value={internship.company || ''}
                onChange={(e) => updateInternship(index, 'company', e.target.value)}
                placeholder="Company name"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Role</Label>
              <Input
                value={internship.role || ''}
                onChange={(e) => updateInternship(index, 'role', e.target.value)}
                placeholder="Your role/position"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Duration</Label>
              <Input
                value={internship.duration || ''}
                onChange={(e) => updateInternship(index, 'duration', e.target.value)}
                placeholder="e.g., 3 months, Summer 2023"
                className="mt-1"
              />
            </div>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addInternship}
        className="w-full border-dashed border-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Previous Internship
      </Button>
    </div>
  );
};

export default PreviousInternshipsSection;
