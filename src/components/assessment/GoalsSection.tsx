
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
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 shadow-sm">
      <div className="space-y-6">
        <div>
          <Label className="text-lg font-semibold text-blue-900 mb-3 block">
            What are your primary career goals?
          </Label>
          <p className="text-sm text-blue-700 mb-4">Select all that apply to help us personalize your assessment</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {predefinedGoals.map((goal) => (
            <Badge
              key={goal}
              variant={selectedGoals.includes(goal) ? "default" : "outline"}
              className={`cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 min-h-[60px] flex items-center text-center ${
                selectedGoals.includes(goal)
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg transform scale-105'
                  : 'border-blue-200 text-blue-700 hover:border-blue-300 hover:bg-blue-100 hover:shadow-md hover:scale-102'
              }`}
              onClick={() => onGoalToggle(goal)}
            >
              {goal}
            </Badge>
          ))}
          
          <Badge
            variant="outline"
            className="cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 border-dashed border-blue-300 text-blue-600 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-700 min-h-[60px] flex items-center"
            onClick={() => setShowGoalInput(true)}
          >
            <Plus size={18} className="mr-2" />
            Add custom goal
          </Badge>
        </div>
        
        {showGoalInput && (
          <div className="bg-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex gap-3">
              <Input
                placeholder="Describe your custom career goal..."
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCustomGoal()}
                className="flex-1 border-blue-300 focus:border-blue-500 focus:ring-blue-500 bg-white"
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
                className="px-6 border-blue-300 hover:bg-blue-50"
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
