
import React from 'react';
import { Button } from '@/components/ui/button';
import { Settings, Layout, Eye } from 'lucide-react';

interface ResumeEditorViewModeToggleProps {
  viewMode: 'edit' | 'preview' | 'split';
  onViewModeChange: (mode: 'edit' | 'preview' | 'split') => void;
}

const ResumeEditorViewModeToggle: React.FC<ResumeEditorViewModeToggleProps> = ({
  viewMode,
  onViewModeChange
}) => {
  return (
    <div className="flex border border-gray-300 rounded-lg">
      <Button
        variant={viewMode === 'edit' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewModeChange('edit')}
        className="rounded-r-none"
      >
        <Settings className="w-4 h-4" />
      </Button>
      <Button
        variant={viewMode === 'split' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewModeChange('split')}
        className="rounded-none border-x"
      >
        <Layout className="w-4 h-4" />
      </Button>
      <Button
        variant={viewMode === 'preview' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewModeChange('preview')}
        className="rounded-l-none"
      >
        <Eye className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default ResumeEditorViewModeToggle;
