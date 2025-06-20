
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, X, Award } from 'lucide-react';

interface CertificationsSectionProps {
  certifications: Array<{
    name: string;
    issuer: string;
    date: string;
    credentialId?: string;
  }>;
  onUpdate: (certifications: any[]) => void;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({ 
  certifications = [], 
  onUpdate 
}) => {
  const addCertification = () => {
    const newCertifications = [...certifications, { name: '', issuer: '', date: '', credentialId: '' }];
    onUpdate(newCertifications);
  };

  const removeCertification = (index: number) => {
    const newCertifications = certifications.filter((_, i) => i !== index);
    onUpdate(newCertifications);
  };

  const updateCertification = (index: number, field: string, value: string) => {
    const newCertifications = [...certifications];
    newCertifications[index] = { ...newCertifications[index], [field]: value };
    onUpdate(newCertifications);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Award className="w-5 h-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold">Certifications</h3>
        </div>
        <Button onClick={addCertification} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Certification
        </Button>
      </div>

      <div className="space-y-4">
        {certifications.map((cert, index) => (
          <div key={index} className="p-4 border rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-medium">Certification {index + 1}</h4>
              <Button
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
                <Label htmlFor={`cert-name-${index}`}>Certification Name</Label>
                <Input
                  id={`cert-name-${index}`}
                  value={cert.name}
                  onChange={(e) => updateCertification(index, 'name', e.target.value)}
                  placeholder="e.g., AWS Certified Solutions Architect"
                />
              </div>
              <div>
                <Label htmlFor={`cert-issuer-${index}`}>Issuing Organization</Label>
                <Input
                  id={`cert-issuer-${index}`}
                  value={cert.issuer}
                  onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                  placeholder="e.g., Amazon Web Services"
                />
              </div>
              <div>
                <Label htmlFor={`cert-date-${index}`}>Date Obtained</Label>
                <Input
                  id={`cert-date-${index}`}
                  type="date"
                  value={cert.date}
                  onChange={(e) => updateCertification(index, 'date', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor={`cert-id-${index}`}>Credential ID (Optional)</Label>
                <Input
                  id={`cert-id-${index}`}
                  value={cert.credentialId || ''}
                  onChange={(e) => updateCertification(index, 'credentialId', e.target.value)}
                  placeholder="e.g., AWS-ASA-12345"
                />
              </div>
            </div>
          </div>
        ))}
        
        {certifications.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Award className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No certifications added yet</p>
            <p className="text-sm">Click "Add Certification" to get started</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default CertificationsSection;
