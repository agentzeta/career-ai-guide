
import React from 'react';
import { FileText, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AdditionalInfoSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const AdditionalInfoSection: React.FC<AdditionalInfoSectionProps> = ({
  formData,
  onInputChange
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-gray-100 to-slate-100 rounded-lg">
          <FileText className="w-5 h-5 text-gray-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Additional Information</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="willWorkProBono" className="text-sm font-medium text-gray-700">Will you work pro-bono initially?</Label>
          <Select value={formData.willWorkProBono} onValueChange={(value) => onInputChange('willWorkProBono', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes</SelectItem>
              <SelectItem value="no">No</SelectItem>
              <SelectItem value="maybe">Maybe, depends on opportunity</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="hoursPerDay" className="text-sm font-medium text-gray-700">Hours per day you can work</Label>
          <Input
            id="hoursPerDay"
            value={formData.hoursPerDay}
            onChange={(e) => onInputChange('hoursPerDay', e.target.value)}
            className="mt-1"
            placeholder="e.g., 6-8 hours"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="specialCircumstances" className="text-sm font-medium text-gray-700">Special Circumstances (Optional)</Label>
        <Textarea
          id="specialCircumstances"
          value={formData.specialCircumstances}
          onChange={(e) => onInputChange('specialCircumstances', e.target.value)}
          className="mt-1"
          rows={3}
          placeholder="Any special circumstances, constraints, or requirements..."
        />
      </div>

      <div>
        <Label htmlFor="coverLetter" className="text-sm font-medium text-gray-700">Cover Letter</Label>
        <Textarea
          id="coverLetter"
          value={formData.coverLetter}
          onChange={(e) => onInputChange('coverLetter', e.target.value)}
          className="mt-1"
          rows={5}
          placeholder="Write a brief cover letter explaining your interest and qualifications..."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="resumeUrl" className="text-sm font-medium text-gray-700 flex items-center">
            <Upload className="w-4 h-4 mr-2" />
            Resume URL
          </Label>
          <Input
            id="resumeUrl"
            value={formData.resumeUrl}
            onChange={(e) => onInputChange('resumeUrl', e.target.value)}
            className="mt-1"
            placeholder="Link to your resume"
          />
        </div>

        <div>
          <Label htmlFor="projectsShowcaseUrl" className="text-sm font-medium text-gray-700 flex items-center">
            <Upload className="w-4 h-4 mr-2" />
            Projects Showcase URL
          </Label>
          <Input
            id="projectsShowcaseUrl"
            value={formData.projectsShowcaseUrl}
            onChange={(e) => onInputChange('projectsShowcaseUrl', e.target.value)}
            className="mt-1"
            placeholder="Link to your portfolio/projects"
          />
        </div>
      </div>
    </div>
  );
};

export default AdditionalInfoSection;
