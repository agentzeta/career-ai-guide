
import React from 'react';

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

interface ResumeHeaderProps {
  personalInfo: PersonalInfo;
}

const ResumeHeader: React.FC<ResumeHeaderProps> = ({ personalInfo }) => {
  return (
    <div className="bg-gray-50 p-8 border-b">
      <div className="text-center">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        {(personalInfo.linkedin || personalInfo.website) && (
          <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm text-blue-600">
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeHeader;
