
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
  if (selectedGoals.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-2 border-emerald-200 rounded-2xl p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="p-2 bg-emerald-100 rounded-lg mr-3">
            <Sparkles className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-emerald-900">
              AI-Suggested Skills
            </h3>
            <p className="text-sm text-emerald-700">Personalized recommendations based on your goals</p>
          </div>
        </div>
        {!isGeneratingSkills && showAISkills && suggestedSkills.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRefreshSuggestions}
            className="border-emerald-300 text-emerald-700 hover:bg-emerald-100"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        )}
      </div>
      
      {isGeneratingSkills ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mx-auto mb-3" />
            <span className="text-emerald-700 font-medium">Generating personalized skill suggestions...</span>
            <p className="text-sm text-emerald-600 mt-1">Analyzing your career goals</p>
          </div>
        </div>
      ) : showAISkills && suggestedSkills.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestedSkills.map((skill) => (
            <Badge
              key={skill}
              variant={selectedSkills.includes(skill) ? "default" : "outline"}
              className={`cursor-pointer justify-center py-4 px-6 transition-all text-sm font-medium rounded-xl border-2 min-h-[60px] flex items-center text-center ${
                selectedSkills.includes(skill)
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-emerald-600 shadow-lg transform scale-105'
                  : 'border-emerald-200 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-100 hover:shadow-md hover:scale-102'
              }`}
              onClick={() => onSkillToggle(skill)}
            >
              {skill}
            </Badge>
          ))}
        </div>
      ) : selectedGoals.length > 0 && !isGeneratingSkills ? (
        <div className="text-center py-8">
          <div className="p-3 bg-emerald-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-emerald-600" />
          </div>
          <p className="text-emerald-700 mb-4 font-medium">
            Generate AI-powered skill suggestions based on your selected goals
          </p>
          <Button
            onClick={onRefreshSuggestions}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Suggestions
          </Button>
        </div>
      ) : null}
    </div>
  );
}
