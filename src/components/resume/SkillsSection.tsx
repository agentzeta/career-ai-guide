
import React from 'react';
import { Code, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SkillsSectionProps {
  skills: string[];
  onUpdate: (skills: string[]) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, onUpdate }) => {
  const [newSkill, setNewSkill] = React.useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      onUpdate([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    onUpdate(skills.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
          <Code className="w-5 h-5 text-orange-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Skills</h3>
      </div>

      <div className="flex gap-2">
        <div className="flex-1">
          <Label htmlFor="newSkill" className="text-sm font-medium text-gray-700">Add Skill</Label>
          <Input
            id="newSkill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., JavaScript, Python, React..."
            className="mt-1"
          />
        </div>
        <Button
          type="button"
          onClick={addSkill}
          className="mt-6"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge key={index} variant="secondary" className="text-sm">
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              className="ml-2 text-gray-500 hover:text-red-500"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
      </div>

      {skills.length === 0 && (
        <p className="text-gray-500 text-sm italic">No skills added yet. Add your first skill above.</p>
      )}
    </div>
  );
};

export default SkillsSection;
