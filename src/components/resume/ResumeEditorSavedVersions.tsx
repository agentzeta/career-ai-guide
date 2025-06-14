
import React from 'react';
import { Button } from '@/components/ui/button';

interface SavedVersion {
  id: number;
  name: string;
  data: any;
  createdAt: string;
}

interface ResumeEditorSavedVersionsProps {
  savedVersions: SavedVersion[];
  onVersionSelect: (data: any) => void;
}

const ResumeEditorSavedVersions: React.FC<ResumeEditorSavedVersionsProps> = ({
  savedVersions,
  onVersionSelect
}) => {
  if (savedVersions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">Saved Versions ({savedVersions.length}/10)</h3>
        <div className="flex gap-2">
          {savedVersions.slice(-3).map((version) => (
            <Button
              key={version.id}
              variant="outline"
              size="sm"
              onClick={() => onVersionSelect(version.data)}
            >
              {version.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeEditorSavedVersions;
