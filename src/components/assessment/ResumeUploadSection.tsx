
import React, { useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';

interface ResumeUploadSectionProps {
  uploadedFile: File | null;
  onFileUpload: (file: File | null) => void;
}

const ResumeUploadSection: React.FC<ResumeUploadSectionProps> = ({
  uploadedFile,
  onFileUpload
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const removeFile = () => {
    onFileUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 shadow-sm">
      <div className="space-y-6">
        <div>
          <Label className="text-lg font-semibold text-green-900 mb-3 block">
            Upload Your Resume (Optional)
          </Label>
          <p className="text-sm text-green-700 mb-4">
            Upload your resume to help us analyze your current skills and experience
          </p>
        </div>

        {!uploadedFile ? (
          <Card className="p-8 border-2 border-dashed border-green-300 hover:border-green-400 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}>
            <div className="text-center">
              <Upload className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-green-900 mb-2">
                Drop your resume here or click to browse
              </h3>
              <p className="text-sm text-green-600 mb-4">
                Supports PDF, DOC, DOCX files up to 10MB
              </p>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <FileText className="w-4 h-4 mr-2" />
                Choose File
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 bg-green-100 border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">{uploadedFile.name}</p>
                  <p className="text-sm text-green-600">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={removeFile}
                className="border-green-300 text-green-700 hover:bg-green-50"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default ResumeUploadSection;
