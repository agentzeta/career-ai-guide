
import React from 'react';
import { Award, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface CertificationsSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  formData,
  onInputChange
}) => {
  const addCertification = () => {
    const newCertifications = [...(formData.certifications || []), { 
      name: '', issuer: '', date: '', credentialId: '' 
    }];
    onInputChange('certifications', newCertifications);
  };

  const removeCertification = (index: number) => {
    const newCertifications = formData.certifications.filter((_: any, i: number) => i !== index);
    onInputChange('certifications', newCertifications);
  };

  const updateCertification = (index: number, field: string, value: string) => {
    const newCertifications = [...formData.certifications];
    newCertifications[index] = { ...newCertifications[index], [field]: value };
    onInputChange('certifications', newCertifications);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg">
          <Award className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Certifications</h3>
      </div>

      {formData.certifications?.map((certification: any, index: number) => (
        <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-medium text-gray-700">Certification {index + 1}</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeCertification(index)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Certification Name</Label>
              <Input
                value={certification.name || ''}
                onChange={(e) => updateCertification(index, 'name', e.target.value)}
                placeholder="e.g., AWS Certified Solutions Architect"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Issuing Organization</Label>
              <Input
                value={certification.issuer || ''}
                onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                placeholder="e.g., Amazon Web Services"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Date Obtained</Label>
              <Input
                type="date"
                value={certification.date || ''}
                onChange={(e) => updateCertification(index, 'date', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Credential ID (Optional)</Label>
              <Input
                value={certification.credentialId || ''}
                onChange={(e) => updateCertification(index, 'credentialId', e.target.value)}
                placeholder="e.g., AWS-ASA-12345"
                className="mt-1"
              />
            </div>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addCertification}
        className="w-full border-dashed border-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Certification
      </Button>
    </div>
  );
};

export default CertificationsSection;
