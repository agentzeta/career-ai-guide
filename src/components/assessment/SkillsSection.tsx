
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface SkillsSectionProps {
  selectedSkills: string[];
  onSkillToggle: (skill: string) => void;
  onAddCustomSkill: (skill: string) => void;
}

const predefinedSkills = [
  "Technical Programming",
  "Leadership & Management", 
  "Communication & Presentation",
  "Strategic Thinking",
  "Problem Solving",
  "Project Management",
  "Data Analysis",
  "Design & UX",
  "Sales & Marketing",
  "Financial Management"
];

export default function SkillsSection({ selectedSkills, onSkillToggle, onAddCustomSkill }: SkillsSectionProps) {
  const [customSkill, setCustomSkill] = useState("");
  const [showSkillInput, setShowSkillInput] = useState(false);

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      onAddCustomSkill(customSkill.trim());
      setCustomSkill("");
      setShowSkillInput(false);
    }
  };

  return (
    <div>
      <div className="flex items-center mb-4">
        <Label className="text-base font-medium text-gray-900">
          Additional skills and areas to assess (Select all that apply)
        </Label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {predefinedSkills.map((skill) => (
          <Badge
            key={skill}
            variant={selectedSkills.includes(skill) ? "default" : "outline"}
            className={`cursor-pointer justify-center py-3 px-4 transition-all text-sm ${
              selectedSkills.includes(skill)
                ? 'bg-black text-white border-black'
                : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
            }`}
            onClick={() => onSkillToggle(skill)}
          >
            {skill}
          </Badge>
        ))}
        
        <Badge
          variant="outline"
          className="cursor-pointer justify-center py-3 px-4 transition-all text-sm border-dashed border-gray-400 text-gray-600 hover:border-gray-500 hover:bg-gray-50"
          onClick={() => setShowSkillInput(true)}
        >
          <Plus size={16} className="mr-2" />
          Something else
        </Badge>
      </div>
      
      {showSkillInput && (
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type your custom skill area..."
            value={customSkill}
            onChange={(e) => setCustomSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
            className="flex-1"
            autoFocus
          />
          <Button
            onClick={handleAddCustomSkill}
            disabled={!customSkill.trim()}
            variant="outline"
            size="sm"
            className="px-3"
          >
            Add
          </Button>
          <Button
            onClick={() => {
              setShowSkillInput(false);
              setCustomSkill("");
            }}
            variant="ghost"
            size="sm"
            className="px-3"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
