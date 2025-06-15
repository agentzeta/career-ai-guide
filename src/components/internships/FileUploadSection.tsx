
import React from 'react';
import { Upload, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FileUploadSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'resume' | 'projects') => void;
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
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-xl shadow-md">
          <Upload className="w-6 h-6 text-teal-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Documents & Portfolio</h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="resume" className="text-sm font-semibold text-gray-700 flex items-center">
            <FileText className="w-4 h-4 mr-2 text-red-500" />
            Upload Resume *
          </Label>
          <div className="relative">
            <Input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => onFileUpload(e, 'resume')}
              disabled={uploadingResume}
              className="file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-cyan-50 file:to-teal-50 file:text-cyan-700 hover:file:from-cyan-100 hover:file:to-teal-100 border-2 border-dashed border-gray-300 hover:border-cyan-400 transition-colors duration-200 p-4"
            />
            {uploadingResume && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-cyan-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-cyan-600 font-medium">Uploading...</span>
                </div>
              </div>
            )}
            {formData.resume && (
              <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 font-medium flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  ✓ Resume uploaded successfully
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="projectsShowcase" className="text-sm font-semibold text-gray-700 flex items-center">
            <FileText className="w-4 h-4 mr-2 text-teal-500" />
            Projects Showcase
          </Label>
          <div className="relative">
            <Input
              id="projectsShowcase"
              type="file"
              accept=".pdf,.doc,.docx,.zip"
              onChange={(e) => onFileUpload(e, 'projects')}
              disabled={uploadingProjects}
              className="file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-teal-50 file:to-cyan-50 file:text-teal-700 hover:file:from-teal-100 hover:file:to-cyan-100 border-2 border-dashed border-gray-300 hover:border-teal-400 transition-colors duration-200 p-4"
            />
            {uploadingProjects && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-teal-600 font-medium">Uploading...</span>
                </div>
              </div>
            )}
            {formData.projectsShowcase && (
              <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 font-medium flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  ✓ Projects showcase uploaded successfully
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="coverLetter" className="text-sm font-semibold text-gray-700 flex items-center">
          <FileText className="w-4 h-4 mr-2 text-indigo-500" />
          Cover Letter *
        </Label>
        <Textarea
          id="coverLetter"
          value={formData.coverLetter}
          onChange={(e) => onInputChange('coverLetter', e.target.value)}
          className="border-2 border-gray-200 focus:border-indigo-400 transition-colors duration-200 rounded-xl p-4 min-h-[120px]"
          placeholder="Tell us why you're interested in internships and what you hope to achieve. This is your chance to make a great first impression!"
          rows={5}
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          A compelling cover letter helps us understand your motivation and match you with the right opportunities.
        </p>
      </div>
    </div>
  );
};

export default FileUploadSection;
