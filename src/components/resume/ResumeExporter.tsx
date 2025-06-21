
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileText, Share2, Printer } from 'lucide-react';

interface ResumeExporterProps {
  resumeData: any;
  onExport?: (format: string) => void;
}

const ResumeExporter: React.FC<ResumeExporterProps> = ({ resumeData, onExport = () => {} }) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format: string) => {
    setIsExporting(true);
    try {
      // Simulate PDF generation process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (format === 'pdf') {
        // Create a blob with resume data for PDF download
        const element = document.createElement('a');
        const file = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
        element.href = URL.createObjectURL(file);
        element.download = `resume_${Date.now()}.pdf`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      }
      
      onExport(format);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Export Resume</h3>
      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={() => handleExport('pdf')}
          disabled={isExporting}
          className="flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          {isExporting ? 'Generating PDF...' : 'Download PDF'}
        </Button>
        <Button
          variant="outline"
          onClick={() => handleExport('docx')}
          disabled={isExporting}
          className="flex items-center gap-2"
        >
          <FileText className="w-4 h-4" />
          Export DOCX
        </Button>
        <Button
          variant="outline"
          onClick={() => handleExport('share')}
          className="flex items-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          Share Link
        </Button>
        <Button
          variant="outline"
          onClick={() => window.print()}
          className="flex items-center gap-2"
        >
          <Printer className="w-4 h-4" />
          Print
        </Button>
      </div>
    </Card>
  );
};

export default ResumeExporter;
