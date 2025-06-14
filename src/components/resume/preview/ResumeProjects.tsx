
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

interface ResumeProjectsProps {
  projects: Project[];
}

const ResumeProjects: React.FC<ResumeProjectsProps> = ({ projects }) => {
  if (projects.length === 0) return null;

  return (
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
  );
};

export default ResumeProjects;
