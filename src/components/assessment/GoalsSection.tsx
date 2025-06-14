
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
    <div>
      <Label className="text-base font-medium text-gray-900 mb-4 block">
        What are your primary career goals? (Select all that apply)
      </Label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {predefinedGoals.map((goal) => (
          <Badge
            key={goal}
            variant={selectedGoals.includes(goal) ? "default" : "outline"}
            className={`cursor-pointer justify-center py-3 px-4 transition-all text-sm ${
              selectedGoals.includes(goal)
                ? 'bg-black text-white border-black'
                : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
            }`}
            onClick={() => onGoalToggle(goal)}
          >
            {goal}
          </Badge>
        ))}
        
        <Badge
          variant="outline"
          className="cursor-pointer justify-center py-3 px-4 transition-all text-sm border-dashed border-gray-400 text-gray-600 hover:border-gray-500 hover:bg-gray-50"
          onClick={() => setShowGoalInput(true)}
        >
          <Plus size={16} className="mr-2" />
          Something else
        </Badge>
      </div>
      
      {showGoalInput && (
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type your custom goal..."
            value={customGoal}
            onChange={(e) => setCustomGoal(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomGoal()}
            className="flex-1"
            autoFocus
          />
          <Button
            onClick={handleAddCustomGoal}
            disabled={!customGoal.trim()}
            variant="outline"
            size="sm"
            className="px-3"
          >
            Add
          </Button>
          <Button
            onClick={() => {
              setShowGoalInput(false);
              setCustomGoal("");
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
