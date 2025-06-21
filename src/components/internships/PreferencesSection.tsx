
import React from 'react';
import { Target } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PreferencesCheckboxes from './PreferencesCheckboxes';

interface PreferencesSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const PreferencesSection: React.FC<PreferencesSectionProps> = ({
  formData,
  onInputChange
}) => {
  const industries = [
    'Technology', 'Finance', 'Healthcare', 'Education', 'E-commerce',
    'Marketing', 'Consulting', 'Media', 'Non-profit', 'Government'
  ];

  const jobAreas = [
    'Software Development', 'Data Science', 'Product Management', 'Design',
    'Marketing', 'Sales', 'Operations', 'Research', 'Consulting', 'Other'
  ];

  const workPreferences = [
    'Remote', 'On-site', 'Hybrid', 'Flexible'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg">
          <Target className="w-5 h-5 text-indigo-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Work Preferences</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="preferredIndustry" className="text-sm font-medium text-gray-700">Preferred Industry</Label>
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
          <Label htmlFor="preferredJobArea" className="text-sm font-medium text-gray-700">Preferred Job Area</Label>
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

        <div>
          <Label htmlFor="preferredLocation" className="text-sm font-medium text-gray-700">Preferred Location</Label>
          <Input
            id="preferredLocation"
            value={formData.preferredLocation}
            onChange={(e) => onInputChange('preferredLocation', e.target.value)}
            className="mt-1"
            placeholder="e.g., San Francisco, Remote"
          />
        </div>

        <div>
          <Label htmlFor="workPreference" className="text-sm font-medium text-gray-700">Work Preference</Label>
          <Select value={formData.workPreference} onValueChange={(value) => onInputChange('workPreference', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select work preference" />
            </SelectTrigger>
            <SelectContent>
              {workPreferences.map(pref => (
                <SelectItem key={pref} value={pref}>{pref}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <PreferencesCheckboxes formData={formData} onInputChange={onInputChange} />
    </div>
  );
};

export default PreferencesSection;
