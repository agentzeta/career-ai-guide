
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
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 shadow-sm">
      <div className="space-y-6">
        <div>
          <Label className="text-lg font-semibold text-purple-900 mb-3 block">
            Additional skills and areas to assess
          </Label>
          <p className="text-sm text-purple-700 mb-4">Select areas you'd like to include in your personalized assessment</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {predefinedSkills.map((skill) => (
            <Badge
              key={skill}
              variant={selectedSkills.includes(skill) ? "default" : "outline"}
              className={`cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 min-h-[60px] flex items-center text-center ${
                selectedSkills.includes(skill)
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white border-purple-600 shadow-lg transform scale-105'
                  : 'border-purple-200 text-purple-700 hover:border-purple-300 hover:bg-purple-100 hover:shadow-md hover:scale-102'
              }`}
              onClick={() => onSkillToggle(skill)}
            >
              {skill}
            </Badge>
          ))}
          
          <Badge
            variant="outline"
            className="cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 border-dashed border-purple-300 text-purple-600 hover:border-purple-400 hover:bg-purple-100 hover:text-purple-700 min-h-[60px] flex items-center"
            onClick={() => setShowSkillInput(true)}
          >
            <Plus size={18} className="mr-2" />
            Add custom skill
          </Badge>
        </div>
        
        {showSkillInput && (
          <div className="bg-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex gap-3">
              <Input
                placeholder="Describe your custom skill area..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                className="flex-1 border-purple-300 focus:border-purple-500 focus:ring-purple-500 bg-white"
                autoFocus
              />
              <Button
                onClick={handleAddCustomSkill}
                disabled={!customSkill.trim()}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6"
              >
                Add
              </Button>
              <Button
                onClick={() => {
                  setShowSkillInput(false);
                  setCustomSkill("");
                }}
                variant="outline"
                className="px-6 border-purple-300 hover:bg-purple-50"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
