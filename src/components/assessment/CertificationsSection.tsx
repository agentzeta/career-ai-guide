
import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X, Award } from 'lucide-react';

interface CertificationsSectionProps {
  certifications: string[];
  onCertificationsChange: (certifications: string[]) => void;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  certifications,
  onCertificationsChange
}) => {
  const [newCert, setNewCert] = React.useState('');

  const addCertification = () => {
    if (newCert.trim() && !certifications.includes(newCert.trim())) {
      onCertificationsChange([...certifications, newCert.trim()]);
      setNewCert('');
    }
  };

  const removeCertification = (certToRemove: string) => {
    onCertificationsChange(certifications.filter(cert => cert !== certToRemove));
  };

  return (
    <Card className="p-6 border border-gray-200 shadow-sm">
      <div className="flex items-center space-x-2 mb-4">
        <Award className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-medium text-gray-900">Professional Certifications</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-4 font-light">
        Add any professional certifications, licenses, or credentials you've earned
      </p>

      <div className="space-y-4">
        <div className="flex space-x-2">
          <Input
            value={newCert}
            onChange={(e) => setNewCert(e.target.value)}
            placeholder="e.g., AWS Certified Solutions Architect, PMP, Google Analytics..."
            onKeyPress={(e) => e.key === 'Enter' && addCertification()}
            className="flex-1"
          />
          <Button
            type="button"
            onClick={addCertification}
            disabled={!newCert.trim()}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {certifications.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Your Certifications:</p>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <Badge key={cert} variant="secondary" className="bg-blue-50 text-blue-800 border-blue-200">
                  {cert}
                  <button
                    onClick={() => removeCertification(cert)}
                    className="ml-2 hover:text-blue-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default CertificationsSection;
