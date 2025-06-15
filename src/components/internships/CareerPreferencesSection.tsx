
import React from 'react';
import { Briefcase } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CareerPreferencesSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  industries: string[];
  jobAreas: string[];
}

const CareerPreferencesSection: React.FC<CareerPreferencesSectionProps> = ({
  formData,
  onInputChange,
  industries,
  jobAreas
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
          <Briefcase className="w-5 h-5 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Career Preferences</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="preferredIndustry" className="text-sm font-medium text-gray-700">Preferred Industry *</Label>
          <Select value={formData.preferredIndustry} onValueChange={(value) => onInputChange('preferredIndustry', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map(industry => (
                <SelectItem key={industry} value={industry}>{industry}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="preferredJobArea" className="text-sm font-medium text-gray-700">Preferred Job Area *</Label>
          <Select value={formData.preferredJobArea} onValueChange={(value) => onInputChange('preferredJobArea', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select job area" />
            </SelectTrigger>
            <SelectContent>
              {jobAreas.map(area => (
                <SelectItem key={area} value={area}>{area}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="preferredLocation" className="text-sm font-medium text-gray-700">Preferred Work Location</Label>
        <Input
          id="preferredLocation"
          value={formData.preferredLocation}
          onChange={(e) => onInputChange('preferredLocation', e.target.value)}
          className="mt-1"
          placeholder="e.g., New York, San Francisco, London"
        />
      </div>

      <div>
        <Label htmlFor="workPreference" className="text-sm font-medium text-gray-700">Work Preference *</Label>
        <Select value={formData.workPreference} onValueChange={(value) => onInputChange('workPreference', value)}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select work preference" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="remote">Work from Home</SelectItem>
            <SelectItem value="office">In-Office</SelectItem>
            <SelectItem value="hybrid">Hybrid</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default CareerPreferencesSection;
