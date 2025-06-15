
import React from 'react';
import { Upload } from 'lucide-react';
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
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg">
          <Upload className="w-5 h-5 text-teal-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Documents & Portfolio</h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="resume" className="text-sm font-medium text-gray-700">Upload Resume *</Label>
          <div className="mt-1">
            <Input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => onFileUpload(e, 'resume')}
              disabled={uploadingResume}
              className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100"
            />
            {uploadingResume && <p className="text-sm text-cyan-600 mt-1">Uploading...</p>}
            {formData.resume && <p className="text-sm text-green-600 mt-1">✓ Resume uploaded</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="projectsShowcase" className="text-sm font-medium text-gray-700">Projects Showcase</Label>
          <div className="mt-1">
            <Input
              id="projectsShowcase"
              type="file"
              accept=".pdf,.doc,.docx,.zip"
              onChange={(e) => onFileUpload(e, 'projects')}
              disabled={uploadingProjects}
              className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
            />
            {uploadingProjects && <p className="text-sm text-teal-600 mt-1">Uploading...</p>}
            {formData.projectsShowcase && <p className="text-sm text-green-600 mt-1">✓ Projects showcase uploaded</p>}
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="coverLetter" className="text-sm font-medium text-gray-700">Cover Letter (Optional)</Label>
        <Textarea
          id="coverLetter"
          value={formData.coverLetter}
          onChange={(e) => onInputChange('coverLetter', e.target.value)}
          className="mt-1"
          placeholder="Tell us why you're interested in internships and what you hope to achieve..."
          rows={4}
        />
      </div>
    </div>
  );
};

export default FileUploadSection;
