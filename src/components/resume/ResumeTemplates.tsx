
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

const ResumeTemplates: React.FC = () => {
  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      preview: '/templates/modern-preview.png'
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional professional layout',
      preview: '/templates/classic-preview.png'
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Eye-catching design for creative roles',
      preview: '/templates/creative-preview.png'
    }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Templates</h3>
      <div className="space-y-3">
        {templates.map((template) => (
          <div key={template.id} className="border rounded-lg p-3">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-blue-500" />
              <div className="flex-1">
                <h4 className="font-medium text-sm">{template.name}</h4>
                <p className="text-xs text-gray-600">{template.description}</p>
              </div>
              <Button size="sm" variant="outline">
                Use
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ResumeTemplates;
