
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface ResumeSkillsProps {
  skills: string[];
}

const ResumeSkills: React.FC<ResumeSkillsProps> = ({ skills }) => {
  if (skills.length === 0) return null;

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Skills
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-800">
            {skill}
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default ResumeSkills;
