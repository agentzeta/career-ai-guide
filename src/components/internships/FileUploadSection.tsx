
import React, { useState } from 'react';
import { Upload, FileText, Type, Paperclip } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface FileUploadSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'resume' | 'projects' | 'coverLetter') => void;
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
  const [coverLetterMode, setCoverLetterMode] = useState<'text' | 'file'>('text');
  const [uploadingCoverLetter, setUploadingCoverLetter] = useState(false);

  const handleCoverLetterFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadingCoverLetter(true);
    await onFileUpload(e, 'coverLetter');
    setUploadingCoverLetter(false);
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center space-x-4 mb-10">
        <div className="p-4 bg-gradient-to-r from-slate-100 to-blue-50 rounded-xl shadow-sm">
          <Upload className="w-7 h-7 text-blue-600" />
        </div>
        <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Documents & Portfolio</h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label htmlFor="resume" className="text-base font-semibold text-slate-700 flex items-center">
            <FileText className="w-5 h-5 mr-3 text-red-500" />
            Upload Resume *
          </Label>
          <div className="relative">
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 transition-colors duration-200 rounded-xl p-6 bg-slate-50/50 hover:bg-blue-50/30">
              <Input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => onFileUpload(e, 'resume')}
                disabled={uploadingResume}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-600">Click to upload resume</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOC, or DOCX</p>
              </div>
            </div>
            {uploadingResume && (
              <div className="absolute inset-0 bg-white/90 flex items-center justify-center rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-blue-600 font-medium">Uploading...</span>
                </div>
              </div>
            )}
            {formData.resume && (
              <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-sm text-emerald-700 font-medium flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  ✓ Resume uploaded successfully
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <Label htmlFor="projectsShowcase" className="text-base font-semibold text-slate-700 flex items-center">
            <FileText className="w-5 h-5 mr-3 text-blue-500" />
            Projects Showcase
          </Label>
          <div className="relative">
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 transition-colors duration-200 rounded-xl p-6 bg-slate-50/50 hover:bg-blue-50/30">
              <Input
                id="projectsShowcase"
                type="file"
                accept=".pdf,.doc,.docx,.zip"
                onChange={(e) => onFileUpload(e, 'projects')}
                disabled={uploadingProjects}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-600">Click to upload projects</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX, or ZIP</p>
              </div>
            </div>
            {uploadingProjects && (
              <div className="absolute inset-0 bg-white/90 flex items-center justify-center rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-blue-600 font-medium">Uploading...</span>
                </div>
              </div>
            )}
            {formData.projectsShowcase && (
              <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-sm text-emerald-700 font-medium flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  ✓ Projects showcase uploaded successfully
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold text-slate-700 flex items-center">
            <FileText className="w-5 h-5 mr-3 text-indigo-500" />
            Cover Letter *
          </Label>
          <div className="flex bg-slate-100 rounded-lg p-1">
            <Button
              type="button"
              size="sm"
              variant={coverLetterMode === 'text' ? 'default' : 'ghost'}
              onClick={() => setCoverLetterMode('text')}
              className="text-xs px-3 py-1.5"
            >
              <Type className="w-3 h-3 mr-1" />
              Type
            </Button>
            <Button
              type="button"
              size="sm"
              variant={coverLetterMode === 'file' ? 'default' : 'ghost'}
              onClick={() => setCoverLetterMode('file')}
              className="text-xs px-3 py-1.5"
            >
              <Paperclip className="w-3 h-3 mr-1" />
              Upload
            </Button>
          </div>
        </div>

        {coverLetterMode === 'text' ? (
          <Textarea
            id="coverLetter"
            value={formData.coverLetter}
            onChange={(e) => onInputChange('coverLetter', e.target.value)}
            className="border-2 border-slate-200 focus:border-indigo-400 transition-colors duration-200 rounded-xl p-4 min-h-[140px] bg-white"
            placeholder="Tell us why you're interested in internships and what you hope to achieve. This is your chance to make a great first impression!"
            rows={6}
            required
          />
        ) : (
          <div className="relative">
            <div className="border-2 border-dashed border-slate-300 hover:border-indigo-400 transition-colors duration-200 rounded-xl p-6 bg-slate-50/50 hover:bg-indigo-50/30">
              <Input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleCoverLetterFileUpload}
                disabled={uploadingCoverLetter}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-600">Click to upload cover letter</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX, or TXT</p>
              </div>
            </div>
            {uploadingCoverLetter && (
              <div className="absolute inset-0 bg-white/90 flex items-center justify-center rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-indigo-600 font-medium">Uploading...</span>
                </div>
              </div>
            )}
          </div>
        )}
        
        <p className="text-sm text-slate-500 mt-2">
          A compelling cover letter helps us understand your motivation and match you with the right opportunities.
        </p>
      </div>
    </div>
  );
};

export default FileUploadSection;
