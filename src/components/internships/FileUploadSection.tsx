
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, X } from 'lucide-react';

interface FileUploadSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  onFileUpload: (field: string, file: File) => void;
  uploadingResume: boolean;
  uploadingProjects: boolean;
}

const FileUploadSection: React.FC<FileUploadSectionProps> = ({
  formData,
  onInputChange,
  onFileUpload,
  uploadingResume,
  uploadingProjects
}) => {
  const handleFileUpload = (field: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileUpload(field, file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
          <Upload className="w-5 h-5 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">File Uploads</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Resume Upload */}
        <Card className="p-4">
          <h4 className="font-medium text-gray-800 mb-3">Resume/CV</h4>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            {formData.resumeFile ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm">{formData.resumeFile.name}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onInputChange('resumeFile', null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div>
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Upload your resume</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleFileUpload('resumeFile', e)}
                  className="hidden"
                  id="resume-upload"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('resume-upload')?.click()}
                  disabled={uploadingResume}
                >
                  {uploadingResume ? 'Uploading...' : 'Choose File'}
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Projects Portfolio Upload */}
        <Card className="p-4">
          <h4 className="font-medium text-gray-800 mb-3">Projects Portfolio</h4>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            {formData.portfolioFile ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm">{formData.portfolioFile.name}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onInputChange('portfolioFile', null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div>
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Upload your portfolio</p>
                <input
                  type="file"
                  accept=".pdf,.zip,.rar"
                  onChange={(e) => handleFileUpload('portfolioFile', e)}
                  className="hidden"
                  id="portfolio-upload"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('portfolio-upload')?.click()}
                  disabled={uploadingProjects}
                >
                  {uploadingProjects ? 'Uploading...' : 'Choose File'}
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FileUploadSection;
