
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Check } from 'lucide-react';
import ResumeTemplateVisual from './ResumeTemplateVisual';

interface ResumeTemplateSelectorProps {
  onTemplateSelect: (templateId: string) => void;
  selectedTemplate?: string | null;
}

const ResumeTemplateSelector: React.FC<ResumeTemplateSelectorProps> = ({
  onTemplateSelect,
  selectedTemplate
}) => {
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      category: 'Professional',
      description: 'Clean, contemporary design perfect for tech and corporate roles',
      features: ['ATS-Optimized', 'Clean Layout', 'Modern Typography']
    },
    {
      id: 'executive',
      name: 'Executive',
      category: 'Leadership',
      description: 'Sophisticated design for senior-level positions and executives',
      features: ['Executive Summary', 'Achievement Focus', 'Premium Design']
    },
    {
      id: 'creative',
      name: 'Creative',
      category: 'Design',
      description: 'Eye-catching design for creative professionals and designers',
      features: ['Visual Elements', 'Color Accents', 'Portfolio Section']
    },
    {
      id: 'minimal',
      name: 'Minimal',
      category: 'Simple',
      description: 'Minimalist design focusing on content and readability',
      features: ['Simple Layout', 'Focus on Content', 'Easy to Read']
    },
    {
      id: 'academic',
      name: 'Academic',
      category: 'Education',
      description: 'Traditional format ideal for academic and research positions',
      features: ['Publications Section', 'Research Focus', 'Academic Format']
    },
    {
      id: 'technical',
      name: 'Technical',
      category: 'Engineering',
      description: 'Structured layout perfect for technical and engineering roles',
      features: ['Skills Matrix', 'Project Showcase', 'Technical Details']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-light text-gray-900 mb-4">Choose Your Template</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Select a professional template that matches your industry and career level. 
          All templates are ATS-optimized and fully customizable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {templates.map((template) => (
          <Card 
            key={template.id} 
            className={`relative overflow-hidden border-2 transition-all cursor-pointer hover:shadow-lg ${
              selectedTemplate === template.id 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onTemplateSelect(template.id)}
          >
            {selectedTemplate === template.id && (
              <div className="absolute top-3 right-3 z-10">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
            
            <div className="h-48 bg-white border-b border-gray-200 relative overflow-hidden">
              <ResumeTemplateVisual templateId={template.id} />
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{template.name}</h3>
                <Badge variant="outline" className="text-xs">
                  {template.category}
                </Badge>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{template.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {template.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewTemplate(template.id);
                  }}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className={`flex-1 ${
                    selectedTemplate === template.id
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTemplateSelect(template.id);
                  }}
                >
                  {selectedTemplate === template.id ? 'Selected' : 'Select'}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Template Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">
                  {templates.find(t => t.id === previewTemplate)?.name} Preview
                </h3>
                <Button
                  variant="outline"
                  onClick={() => setPreviewTemplate(null)}
                >
                  Close
                </Button>
              </div>
              <div className="bg-gray-100 p-8 rounded-lg">
                <ResumeTemplateVisual templateId={previewTemplate} isPreview={true} />
              </div>
              <div className="flex gap-3 mt-6">
                <Button
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => {
                    onTemplateSelect(previewTemplate);
                    setPreviewTemplate(null);
                  }}
                >
                  Use This Template
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setPreviewTemplate(null)}
                >
                  Keep Looking
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeTemplateSelector;
