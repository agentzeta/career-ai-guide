
import React from 'react';

interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  current: boolean;
}

interface ResumeExperienceProps {
  experience: Experience[];
}

const ResumeExperience: React.FC<ResumeExperienceProps> = ({ experience }) => {
  if (experience.length === 0) return null;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Work Experience
      </h2>
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <div key={index} className="relative">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
              <div>
                <h3 className="font-medium text-gray-900">{exp.position}</h3>
                <p className="text-blue-600">{exp.company}</p>
              </div>
              <div className="text-sm text-gray-500 mt-1 md:mt-0">
                {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
              </div>
            </div>
            {exp.description && (
              <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResumeExperience;
