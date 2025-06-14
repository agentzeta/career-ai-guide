
import React from 'react';
import { Badge } from '@/components/ui/badge';
import ResumeEditorViewModeToggle from './ResumeEditorViewModeToggle';
import ResumeEditorActions from './ResumeEditorActions';

interface ResumeEditorHeaderProps {
  templateId: string;
  viewMode: 'edit' | 'preview' | 'split';
  onViewModeChange: (mode: 'edit' | 'preview' | 'split') => void;
  onSave: () => void;
  onExport: (format: string) => void;
}

const ResumeEditorHeader: React.FC<ResumeEditorHeaderProps> = ({
  templateId,
  viewMode,
  onViewModeChange,
  onSave,
  onExport
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-medium text-gray-900">Resume Editor</h1>
          <Badge variant="secondary">Template: {templateId}</Badge>
        </div>
        
        <div className="flex items-center gap-3">
          <ResumeEditorViewModeToggle 
            viewMode={viewMode}
            onViewModeChange={onViewModeChange}
          />
          <ResumeEditorActions 
            onSave={onSave}
            onExport={onExport}
          />
        </div>
      </div>
    </div>
  );
};

export default ResumeEditorHeader;
