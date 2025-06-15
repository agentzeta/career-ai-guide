
import React, { useRef } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Upload } from "lucide-react";

interface ResumeBuilderUploadProps {
  onBack: () => void;
  onSkip: () => void;
}

const ResumeBuilderUpload: React.FC<ResumeBuilderUploadProps> = ({
  onBack,
  onSkip
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-6">
        <h2 className="text-4xl font-light text-gray-900 mb-8">Upload Your Resume</h2>
        <p className="text-xl text-gray-600 mb-12">We'll analyze and enhance your existing resume with AI-powered improvements</p>
        
        <Card className="p-16 border-2 border-dashed border-cyan-300 hover:border-teal-400 transition-colors mb-8">
          <FileText className="w-20 h-20 text-cyan-400 mx-auto mb-8" />
          <h3 className="text-2xl font-light text-gray-900 mb-4">Drop your resume here</h3>
          <p className="text-gray-600 mb-8">Supports PDF, DOC, DOCX files up to 10MB</p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
          />
          
          <Button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white px-8 py-4 text-lg"
          >
            <Upload className="w-5 h-5 mr-2" />
            Choose File
          </Button>
        </Card>

        <div className="flex justify-center gap-4">
          <Button 
            variant="outline" 
            onClick={onBack}
            className="border-cyan-300 text-cyan-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:text-teal-700"
          >
            Back
          </Button>
          <Button 
            onClick={onSkip}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
          >
            Skip Upload
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderUpload;
