
import React from 'react';
import { Button } from "@/components/ui/button";
import ResumeTemplateSelector from './ResumeTemplateSelector';

interface ResumeBuilderTemplatesProps {
  selectedTemplate: string | null;
  onTemplateSelect: (templateId: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

const ResumeBuilderTemplates: React.FC<ResumeBuilderTemplatesProps> = ({
  selectedTemplate,
  onTemplateSelect,
  onBack,
  onContinue
}) => {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <ResumeTemplateSelector 
          onTemplateSelect={onTemplateSelect}
          selectedTemplate={selectedTemplate}
        />
        <div className="text-center mt-8">
          <Button variant="outline" onClick={onBack} className="mr-4">
            Back
          </Button>
          <Button 
            onClick={onContinue}
            disabled={!selectedTemplate}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Continue with Template
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderTemplates;
