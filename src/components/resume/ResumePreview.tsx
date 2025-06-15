
import React from 'react';
import { Card } from '@/components/ui/card';
import ResumeHeader from './preview/ResumeHeader';
import ResumeSummary from './preview/ResumeSummary';
import ResumeExperience from './preview/ResumeExperience';
import ResumeEducation from './preview/ResumeEducation';
import ResumeSkills from './preview/ResumeSkills';
import ResumeProjects from './preview/ResumeProjects';
import ResumeAchievements from './preview/ResumeAchievements';
import ResumeCertifications from './preview/ResumeCertifications';

interface ResumeData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
  };
  summary: string;
  experience: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    current: boolean;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field: string;
    graduationDate: string;
    gpa?: string;
  }>;
  skills: string[];
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  achievements: string[];
  certifications?: string[];
}

interface ResumePreviewProps {
  data: ResumeData;
  templateId: string;
  className?: string;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, templateId, className }) => {
  const { personalInfo, summary, experience, education, skills, projects, achievements, certifications } = data;

  return (
    <Card className={`bg-white shadow-lg overflow-hidden ${className}`}>
      <div className="h-full bg-white">
        <ResumeHeader personalInfo={personalInfo} />
        
        <div className="p-8 space-y-8">
          <ResumeSummary summary={summary} />
          <ResumeExperience experience={experience} />
          <ResumeEducation education={education} />
          <ResumeSkills skills={skills} />
          <ResumeProjects projects={projects} />
          <ResumeAchievements achievements={achievements} />
          <ResumeCertifications certifications={certifications || []} />
        </div>
      </div>
    </Card>
  );
};

export default ResumePreview;
