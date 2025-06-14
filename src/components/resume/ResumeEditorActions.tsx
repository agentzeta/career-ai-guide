
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  Save, 
  Share2, 
  Palette
} from 'lucide-react';

interface ResumeEditorActionsProps {
  onSave: () => void;
  onExport: (format: string) => void;
}

const ResumeEditorActions: React.FC<ResumeEditorActionsProps> = ({
  onSave,
  onExport
}) => {
  return (
    <>
      <Button variant="outline" className="text-purple-600 border-purple-200">
        <Palette className="w-4 h-4 mr-2" />
        Customize
      </Button>
      
      <Button variant="outline" onClick={onSave}>
        <Save className="w-4 h-4 mr-2" />
        Save
      </Button>
      
      <Button variant="outline">
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>
      
      <Button 
        className="bg-blue-600 hover:bg-blue-700 text-white"
        onClick={() => onExport('pdf')}
      >
        <Download className="w-4 h-4 mr-2" />
        Export PDF
      </Button>
    </>
  );
};

export default ResumeEditorActions;
