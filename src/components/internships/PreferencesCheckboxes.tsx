
import React from 'react';
import { MapPin, Globe, Brain, Zap, Clock } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface PreferencesCheckboxesProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const PreferencesCheckboxes: React.FC<PreferencesCheckboxesProps> = ({
  formData,
  onInputChange
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="openToRelocation"
          checked={formData.openToRelocation}
          onCheckedChange={(checked) => onInputChange('openToRelocation', checked)}
        />
        <Label htmlFor="openToRelocation" className="flex items-center text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          Open to relocation
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="openToWeb3"
          checked={formData.openToWeb3}
          onCheckedChange={(checked) => onInputChange('openToWeb3', checked)}
        />
        <Label htmlFor="openToWeb3" className="flex items-center text-sm">
          <Globe className="w-4 h-4 mr-1" />
          Open to Web3/Blockchain opportunities
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="openToAI"
          checked={formData.openToAI}
          onCheckedChange={(checked) => onInputChange('openToAI', checked)}
        />
        <Label htmlFor="openToAI" className="flex items-center text-sm">
          <Brain className="w-4 h-4 mr-1" />
          Open to AI/Machine Learning opportunities
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="openToOtherOpportunities"
          checked={formData.openToOtherOpportunities}
          onCheckedChange={(checked) => onInputChange('openToOtherOpportunities', checked)}
        />
        <Label htmlFor="openToOtherOpportunities" className="flex items-center text-sm">
          <Zap className="w-4 h-4 mr-1" />
          Open to opportunities outside of stated preferences
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="openToShortProjects"
          checked={formData.openToShortProjects}
          onCheckedChange={(checked) => onInputChange('openToShortProjects', checked)}
        />
        <Label htmlFor="openToShortProjects" className="flex items-center text-sm">
          <Clock className="w-4 h-4 mr-1" />
          Open to short projects (1-3 months)
        </Label>
      </div>
    </div>
  );
};

export default PreferencesCheckboxes;
