
import React from 'react';
import { FolderOpen, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ProjectsSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  formData,
  onInputChange
}) => {
  const addProject = () => {
    const newProjects = [...(formData.projects || []), {
      name: '',
      description: '',
      technologies: '',
      link: '',
      startDate: '',
      endDate: ''
    }];
    onInputChange('projects', newProjects);
  };

  const removeProject = (index: number) => {
    const newProjects = formData.projects.filter((_: any, i: number) => i !== index);
    onInputChange('projects', newProjects);
  };

  const updateProject = (index: number, field: string, value: string) => {
    const newProjects = [...formData.projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    onInputChange('projects', newProjects);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg">
          <FolderOpen className="w-5 h-5 text-cyan-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Projects & Portfolio</h3>
      </div>

      {formData.projects?.map((project: any, index: number) => (
        <Card key={index} className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-700">Project {index + 1}</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeProject(index)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Project Name</Label>
              <Input
                value={project.name || ''}
                onChange={(e) => updateProject(index, 'name', e.target.value)}
                placeholder="My Awesome Project"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Project Link</Label>
              <Input
                value={project.link || ''}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
                placeholder="https://github.com/username/project"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Technologies Used</Label>
              <Input
                value={project.technologies || ''}
                onChange={(e) => updateProject(index, 'technologies', e.target.value)}
                placeholder="React, Node.js, MongoDB"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-sm font-medium text-gray-700">Start Date</Label>
                <Input
                  type="date"
                  value={project.startDate || ''}
                  onChange={(e) => updateProject(index, 'startDate', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">End Date</Label>
                <Input
                  type="date"
                  value={project.endDate || ''}
                  onChange={(e) => updateProject(index, 'endDate', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700">Description</Label>
            <Textarea
              value={project.description || ''}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
              placeholder="Describe the project, your role, and key achievements..."
              className="mt-1"
              rows={3}
            />
          </div>
        </Card>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addProject}
        className="w-full border-dashed border-2"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Project
      </Button>
    </div>
  );
};

export default ProjectsSection;
