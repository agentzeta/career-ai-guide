
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface ResumeCertificationsProps {
  certifications: string[];
}

const ResumeCertifications: React.FC<ResumeCertificationsProps> = ({ certifications }) => {
  if (certifications.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Certifications
      </h2>
      <div className="grid grid-cols-1 gap-2">
        {certifications.map((cert, index) => (
          <div key={index} className="flex items-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0" />
            <span className="text-gray-800 font-light">{cert}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResumeCertifications;
