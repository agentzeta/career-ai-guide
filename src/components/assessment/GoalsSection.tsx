
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface GoalsSectionProps {
  selectedGoals: string[];
  onGoalToggle: (goal: string) => void;
  onAddCustomGoal: (goal: string) => void;
}

const predefinedGoals = [
  "Get promoted to senior role",
  "Switch to tech industry", 
  "Become a team lead",
  "Start my own business",
  "Master new technology",
  "Improve communication skills",
  "Build technical expertise",
  "Develop leadership abilities"
];

export default function GoalsSection({ selectedGoals, onGoalToggle, onAddCustomGoal }: GoalsSectionProps) {
  const [customGoal, setCustomGoal] = useState("");
  const [showGoalInput, setShowGoalInput] = useState(false);

  const handleAddCustomGoal = () => {
    if (customGoal.trim() && !selectedGoals.includes(customGoal.trim())) {
      onAddCustomGoal(customGoal.trim());
      setCustomGoal("");
      setShowGoalInput(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-lg font-semibold text-gray-900 mb-3 block">
          What are your primary career goals?
        </Label>
        <p className="text-sm text-gray-600 mb-4">Select all that apply to help us personalize your assessment</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {predefinedGoals.map((goal) => (
          <Badge
            key={goal}
            variant={selectedGoals.includes(goal) ? "default" : "outline"}
            className={`cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 min-h-[60px] flex items-center text-center ${
              selectedGoals.includes(goal)
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg transform scale-105'
                : 'border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md hover:scale-102'
            }`}
            onClick={() => onGoalToggle(goal)}
          >
            {goal}
          </Badge>
        ))}
        
        <Badge
          variant="outline"
          className="cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 border-dashed border-gray-300 text-gray-600 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 min-h-[60px] flex items-center"
          onClick={() => setShowGoalInput(true)}
        >
          <Plus size={18} className="mr-2" />
          Add custom goal
        </Badge>
      </div>
      
      {showGoalInput && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex gap-3">
            <Input
              placeholder="Describe your custom career goal..."
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomGoal()}
              className="flex-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              autoFocus
            />
            <Button
              onClick={handleAddCustomGoal}
              disabled={!customGoal.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6"
            >
              Add
            </Button>
            <Button
              onClick={() => {
                setShowGoalInput(false);
                setCustomGoal("");
              }}
              variant="outline"
              className="px-6 border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
