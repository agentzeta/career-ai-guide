
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
}

interface ResumePreviewProps {
  data: ResumeData;
  templateId: string;
  className?: string;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, templateId, className }) => {
  const { personalInfo, summary, experience, education, skills, projects, achievements } = data;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <Card className={`bg-white shadow-lg overflow-hidden ${className}`}>
      <div className="h-full bg-white">
        {/* Header Section */}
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

        <div className="p-8 space-y-8">
          {/* Summary */}
          {summary && (
            <section>
              <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">{summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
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
          )}

          {/* Education */}
          {education.length > 0 && (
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
          )}

          {/* Skills */}
          {skills.length > 0 && (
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
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
                Projects
              </h2>
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div key={index}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{project.name}</h3>
                      {project.link && (
                        <a href={project.link} className="text-blue-600 text-sm hover:underline">
                          View Project
                        </a>
                      )}
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <section>
              <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
                Achievements
              </h2>
              <ul className="space-y-2">
                {achievements.map((achievement, index) => (
                  <li key={index} className="text-gray-700 text-sm flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ResumePreview;
