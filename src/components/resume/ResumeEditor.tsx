
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Save, 
  Share2, 
  Eye, 
  Settings,
  Palette,
  Layout,
  Type
} from 'lucide-react';
import ResumeSectionEditor from './ResumeSectionEditor';
import ResumePreview from './ResumePreview';

interface ResumeEditorProps {
  initialData?: any;
  templateId: string;
  onSave: (data: any) => void;
  onExport: (format: string) => void;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({
  initialData,
  templateId,
  onSave,
  onExport
}) => {
  const [resumeData, setResumeData] = useState(initialData || {
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
    achievements: []
  });

  const [sections, setSections] = useState([
    { 
      id: 'personal', 
      title: 'Personal Information', 
      type: 'personal', 
      data: resumeData.personalInfo,
      isEditing: false 
    },
    { 
      id: 'summary', 
      title: 'Professional Summary', 
      type: 'summary', 
      data: { summary: resumeData.summary },
      isEditing: false 
    }
  ]);

  const [viewMode, setViewMode] = useState<'edit' | 'preview' | 'split'>('split');
  const [savedVersions, setSavedVersions] = useState([]);

  const handleSectionUpdate = (sectionId: string, data: any) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId ? { ...section, data } : section
    ));
    
    // Update resume data
    const updatedData = { ...resumeData };
    const section = sections.find(s => s.id === sectionId);
    if (section) {
      switch (section.type) {
        case 'personal':
          updatedData.personalInfo = data;
          break;
        case 'summary':
          updatedData.summary = data.summary;
          break;
        case 'experience':
          updatedData.experience = data;
          break;
        case 'skills':
          updatedData.skills = data.skills || [];
          break;
        default:
          break;
      }
    }
    setResumeData(updatedData);
  };

  const handleSectionDelete = (sectionId: string) => {
    setSections(prev => prev.filter(section => section.id !== sectionId));
  };

  const handleSectionAdd = (type: string) => {
    const newSection = {
      id: `${type}-${Date.now()}`,
      title: type.charAt(0).toUpperCase() + type.slice(1),
      type,
      data: {},
      isEditing: true
    };
    setSections(prev => [...prev, newSection]);
  };

  const handleAIAssist = async (sectionId: string, prompt: string) => {
    // TODO: Implement AI assistance
    console.log('AI Assist:', sectionId, prompt);
  };

  const handleSave = () => {
    const newVersion = {
      id: Date.now(),
      name: `Version ${savedVersions.length + 1}`,
      data: resumeData,
      createdAt: new Date().toISOString()
    };
    setSavedVersions(prev => [...prev, newVersion]);
    onSave(resumeData);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium text-gray-900">Resume Editor</h1>
            <Badge variant="secondary">Template: {templateId}</Badge>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-lg">
              <Button
                variant={viewMode === 'edit' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('edit')}
                className="rounded-r-none"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'split' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('split')}
                className="rounded-none border-x"
              >
                <Layout className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'preview' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('preview')}
                className="rounded-l-none"
              >
                <Eye className="w-4 h-4" />
              </Button>
            </div>

            {/* Actions */}
            <Button variant="outline" className="text-purple-600 border-purple-200">
              <Palette className="w-4 h-4 mr-2" />
              Customize
            </Button>
            
            <Button variant="outline" onClick={handleSave}>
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
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel */}
        {(viewMode === 'edit' || viewMode === 'split') && (
          <div className={`${viewMode === 'split' ? 'w-1/2' : 'w-full'} overflow-y-auto`}>
            <div className="p-6">
              <ResumeSectionEditor
                sections={sections}
                onSectionUpdate={handleSectionUpdate}
                onSectionDelete={handleSectionDelete}
                onSectionAdd={handleSectionAdd}
                onAIAssist={handleAIAssist}
              />
            </div>
          </div>
        )}

        {/* Preview Panel */}
        {(viewMode === 'preview' || viewMode === 'split') && (
          <div className={`${viewMode === 'split' ? 'w-1/2 border-l border-gray-200' : 'w-full'} overflow-y-auto bg-gray-100`}>
            <div className="p-6">
              <ResumePreview
                data={resumeData}
                templateId={templateId}
                className="max-w-[210mm] mx-auto transform scale-75 origin-top"
              />
            </div>
          </div>
        )}
      </div>

      {/* Saved Versions Panel */}
      {savedVersions.length > 0 && (
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-900">Saved Versions ({savedVersions.length}/10)</h3>
            <div className="flex gap-2">
              {savedVersions.slice(-3).map((version: any) => (
                <Button
                  key={version.id}
                  variant="outline"
                  size="sm"
                  onClick={() => setResumeData(version.data)}
                >
                  {version.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeEditor;
