
import React from 'react';
import { Clock } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface AvailabilitySectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const AvailabilitySection: React.FC<AvailabilitySectionProps> = ({
  formData,
  onInputChange
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg">
          <Clock className="w-5 h-5 text-indigo-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Availability & Commitment</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="hoursPerDay" className="text-sm font-medium text-gray-700">Hours per day you can commit *</Label>
          <Select value={formData.hoursPerDay} onValueChange={(value) => onInputChange('hoursPerDay', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select hours" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2-4">2-4 hours</SelectItem>
              <SelectItem value="4-6">4-6 hours</SelectItem>
              <SelectItem value="6-8">6-8 hours</SelectItem>
              <SelectItem value="8+">8+ hours (Full-time)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="willWorkProBono" className="text-sm font-medium text-gray-700">Willing to work pro-bono for a limited period? *</Label>
          <Select value={formData.willWorkProBono} onValueChange={(value) => onInputChange('willWorkProBono', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes, for learning experience</SelectItem>
              <SelectItem value="no">No, I need compensation</SelectItem>
              <SelectItem value="depends">Depends on the opportunity</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="specialCircumstances" className="text-sm font-medium text-gray-700">Any special circumstances</Label>
        <Textarea
          id="specialCircumstances"
          value={formData.specialCircumstances}
          onChange={(e) => onInputChange('specialCircumstances', e.target.value)}
          className="mt-1"
          placeholder="Any special needs, visa requirements, or other circumstances..."
          rows={3}
        />
      </div>
    </div>
  );
};

export default AvailabilitySection;
