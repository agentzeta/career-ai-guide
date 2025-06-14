import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  GripVertical, 
  Edit3,
  Save,
  X
} from 'lucide-react';

interface Section {
  id: string;
  title: string;
  type: string;
  data: any;
  isEditing: boolean;
}

interface ResumeSectionEditorProps {
  sections: Section[];
  onSectionUpdate: (sectionId: string, data: any) => void;
  onSectionDelete: (sectionId: string) => void;
  onSectionAdd: (type: string) => void;
  onAIAssist: (sectionId: string, prompt: string) => void;
}

const ResumeSectionEditor: React.FC<ResumeSectionEditorProps> = ({
  sections,
  onSectionUpdate,
  onSectionDelete,
  onSectionAdd,
  onAIAssist
}) => {
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [newSkill, setNewSkill] = useState('');

  const sectionTypes = [
    { id: 'experience', name: 'Work Experience', icon: '💼' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'skills', name: 'Skills', icon: '⚡' },
    { id: 'projects', name: 'Projects', icon: '🚀' },
    { id: 'achievements', name: 'Achievements', icon: '🏆' },
    { id: 'certifications', name: 'Certifications', icon: '📜' },
  ];

  const ExperienceEditor = ({ section }: { section: Section }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Company *</Label>
          <Input 
            placeholder="Google" 
            value={section.data.company || ''}
            onChange={(e) => onSectionUpdate(section.id, { ...section.data, company: e.target.value })}
          />
        </div>
        <div>
          <Label>Position *</Label>
          <Input 
            placeholder="Software Engineer" 
            value={section.data.position || ''}
            onChange={(e) => onSectionUpdate(section.id, { ...section.data, position: e.target.value })}
          />
        </div>
        <div>
          <Label>Start Date *</Label>
          <Input 
            type="date" 
            value={section.data.startDate || ''}
            onChange={(e) => onSectionUpdate(section.id, { ...section.data, startDate: e.target.value })}
          />
        </div>
        <div>
          <Label>End Date</Label>
          <Input 
            type="date" 
            value={section.data.endDate || ''}
            onChange={(e) => onSectionUpdate(section.id, { ...section.data, endDate: e.target.value })}
            disabled={section.data.current}
          />
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <input 
          type="checkbox" 
          id={`current-${section.id}`}
          checked={section.data.current || false}
          onChange={(e) => onSectionUpdate(section.id, { ...section.data, current: e.target.checked })}
        />
        <Label htmlFor={`current-${section.id}`}>I currently work here</Label>
      </div>
      <div>
        <Label>Description</Label>
        <textarea 
          className="w-full mt-2 p-3 border border-gray-300 rounded-lg resize-none h-32"
          placeholder="Describe your key responsibilities and achievements..."
          value={section.data.description || ''}
          onChange={(e) => onSectionUpdate(section.id, { ...section.data, description: e.target.value })}
        />
      </div>
    </div>
  );

  const SkillsEditor = ({ section }: { section: Section }) => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input 
          placeholder="Add a skill..."
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && newSkill.trim()) {
              const skills = section.data.skills || [];
              onSectionUpdate(section.id, { 
                ...section.data, 
                skills: [...skills, newSkill.trim()] 
              });
              setNewSkill('');
            }
          }}
        />
        <Button 
          onClick={() => {
            if (newSkill.trim()) {
              const skills = section.data.skills || [];
              onSectionUpdate(section.id, { 
                ...section.data, 
                skills: [...skills, newSkill.trim()] 
              });
              setNewSkill('');
            }
          }}
          className="shrink-0"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {(section.data.skills || []).map((skill: string, index: number) => (
          <Badge key={index} variant="secondary" className="flex items-center gap-1">
            {skill}
            <X 
              className="w-3 h-3 cursor-pointer" 
              onClick={() => {
                const skills = section.data.skills.filter((_: any, i: number) => i !== index);
                onSectionUpdate(section.id, { ...section.data, skills });
              }}
            />
          </Badge>
        ))}
      </div>
    </div>
  );

  const renderSectionEditor = (section: Section) => {
    switch (section.type) {
      case 'experience':
        return <ExperienceEditor section={section} />;
      case 'skills':
        return <SkillsEditor section={section} />;
      default:
        return (
          <div className="text-center py-8 text-gray-500">
            Editor for {section.type} coming soon...
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-light text-gray-900">Edit Your Resume</h3>
        <div className="flex gap-2">
          <Button variant="outline" className="text-blue-600 border-blue-200">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Enhance All
          </Button>
        </div>
      </div>

      {/* Existing Sections */}
      <div className="space-y-4">
        {sections.map((section) => (
          <Card key={section.id} className="border-0 shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                  <h4 className="font-medium text-gray-900">{section.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onAIAssist(section.id, `Improve this ${section.type} section`)}
                    className="text-blue-600 border-blue-200"
                  >
                    <Sparkles className="w-4 h-4 mr-1" />
                    AI Assist
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingSection(editingSection === section.id ? null : section.id)}
                  >
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onSectionDelete(section.id)}
                    className="text-red-600 border-red-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {editingSection === section.id ? (
                <div className="space-y-4">
                  {renderSectionEditor(section)}
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setEditingSection(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => setEditingSection(null)}
                      className="bg-blue-600 text-white"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600 text-sm">
                  Click edit to modify this section
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Add New Section */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
        <div className="p-6">
          <h4 className="font-medium text-gray-900 mb-4">Add New Section</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {sectionTypes.map((type) => (
              <Button
                key={type.id}
                variant="outline"
                onClick={() => onSectionAdd(type.id)}
                className="flex items-center gap-2 h-auto p-4 hover:bg-blue-50 hover:border-blue-300"
              >
                <span className="text-lg">{type.icon}</span>
                <span className="text-sm">{type.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResumeSectionEditor;
