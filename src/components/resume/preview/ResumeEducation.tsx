
import React from 'react';

interface Education {
  institution: string;
  degree: string;
  field: string;
  graduationDate: string;
  gpa?: string;
}

interface ResumeEducationProps {
  education: Education[];
}

const ResumeEducation: React.FC<ResumeEducationProps> = ({ education }) => {
  if (education.length === 0) return null;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Education
      </h2>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div key={index} className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{edu.degree} in {edu.field}</h3>
              <p className="text-blue-600">{edu.institution}</p>
              {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
            </div>
            <div className="text-sm text-gray-500 mt-1 md:mt-0">
              {formatDate(edu.graduationDate)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResumeEducation;
