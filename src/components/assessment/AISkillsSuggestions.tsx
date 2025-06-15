
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, RefreshCw } from "lucide-react";

interface AISkillsSuggestionsProps {
  selectedGoals: string[];
  selectedSkills: string[];
  suggestedSkills: string[];
  isGeneratingSkills: boolean;
  showAISkills: boolean;
  onSkillToggle: (skill: string) => void;
  onRefreshSuggestions: () => void;
}

export default function AISkillsSuggestions({
  selectedGoals,
  selectedSkills,
  suggestedSkills,
  isGeneratingSkills,
  showAISkills,
  onSkillToggle,
  onRefreshSuggestions
}: AISkillsSuggestionsProps) {
  console.log('AISkillsSuggestions render:', {
    selectedGoals,
    selectedSkills,
    suggestedSkills,
    isGeneratingSkills,
    showAISkills
  });

  if (selectedGoals.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-medium text-purple-900">
            AI-Suggested Skills for Your Goals
          </h3>
        </div>
        {!isGeneratingSkills && showAISkills && suggestedSkills.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRefreshSuggestions}
            className="border-purple-300 text-purple-700 hover:bg-purple-100"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        )}
      </div>
      
      {isGeneratingSkills ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-purple-600 mr-3" />
          <span className="text-purple-700">Generating personalized skill suggestions...</span>
        </div>
      ) : showAISkills && suggestedSkills.length > 0 ? (
        <div>
          <p className="text-sm text-purple-700 mb-4">
            Based on your career goals, here are key skills areas to consider for assessment:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {suggestedSkills.map((skill) => (
              <Badge
                key={skill}
                variant={selectedSkills.includes(skill) ? "default" : "outline"}
                className={`cursor-pointer justify-center py-3 px-4 transition-all text-sm ${
                  selectedSkills.includes(skill)
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'border-purple-300 text-purple-700 hover:border-purple-400 hover:bg-purple-50'
                }`}
                onClick={() => onSkillToggle(skill)}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      ) : selectedGoals.length > 0 && !isGeneratingSkills ? (
        <div className="text-center py-8">
          <p className="text-purple-700 mb-4">
            Click the button below to generate AI-powered skill suggestions based on your selected goals.
          </p>
          <Button
            onClick={onRefreshSuggestions}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Skill Suggestions
          </Button>
        </div>
      ) : null}
    </div>
  );
}
