
import React, { useState } from 'react';
import ResumeSectionEditor from './ResumeSectionEditor';
import ResumePreview from './ResumePreview';
import ResumeEditorHeader from './ResumeEditorHeader';
import ResumeEditorSavedVersions from './ResumeEditorSavedVersions';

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
    achievements: [],
    certifications: []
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
        case 'certifications':
          updatedData.certifications = data.certifications || [];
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

  const handleViewModeChange = (mode: 'edit' | 'preview' | 'split') => {
    setViewMode(mode);
  };

  const handleVersionSelect = (data: any) => {
    setResumeData(data);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <ResumeEditorHeader
        templateId={templateId}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
        onSave={handleSave}
        onExport={onExport}
      />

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

      <ResumeEditorSavedVersions
        savedVersions={savedVersions}
        onVersionSelect={handleVersionSelect}
      />
    </div>
  );
};

export default ResumeEditor;
