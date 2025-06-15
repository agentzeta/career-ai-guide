
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  Save, 
  Share2, 
  Palette
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ResumeEditorActionsProps {
  onSave: () => void;
  onExport: (format: string) => void;
}

const ResumeEditorActions: React.FC<ResumeEditorActionsProps> = ({
  onSave,
  onExport
}) => {
  const { toast } = useToast();

  const handleSave = () => {
    try {
      onSave();
      toast({
        title: "Resume saved",
        description: "Your resume has been saved successfully."
      });
    } catch (error) {
      toast({
        title: "Save failed",
        description: "Failed to save your resume. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleExport = (format: string) => {
    try {
      onExport(format);
      toast({
        title: "Export started",
        description: `Your resume is being exported as ${format.toUpperCase()}.`
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export your resume. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <>
      <Button variant="outline" className="text-cyan-600 border-cyan-200 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:text-teal-700">
        <Palette className="w-4 h-4 mr-2" />
        Customize
      </Button>
      
      <Button variant="outline" onClick={handleSave} className="border-cyan-200 text-cyan-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:text-teal-700">
        <Save className="w-4 h-4 mr-2" />
        Save
      </Button>
      
      <Button variant="outline" className="border-cyan-200 text-cyan-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:text-teal-700">
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>
      
      <Button 
        className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
        onClick={() => handleExport('pdf')}
      >
        <Download className="w-4 h-4 mr-2" />
        Export PDF
      </Button>
    </>
  );
};

export default ResumeEditorActions;
