
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, RefreshCw, Brain } from "lucide-react";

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
  // Always show the section if goals are selected
  if (selectedGoals.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-2 border-emerald-200 rounded-2xl p-8 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="p-3 bg-emerald-100 rounded-lg mr-4">
            <Brain className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-emerald-900 mb-1">
              🤖 AI-Generated Skills
            </h3>
            <p className="text-sm text-emerald-700">Skills recommended based on your career goals</p>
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
            <p className="text-sm text-emerald-600 mt-1">Analyzing your career goals with AI</p>
          </div>
        </div>
      ) : showAISkills && suggestedSkills.length > 0 ? (
        <div>
          <div className="mb-4 p-4 bg-white rounded-lg border border-emerald-200">
            <h4 className="text-md font-medium text-emerald-900 mb-2">🎯 Recommended Skills for Your Goals:</h4>
            <p className="text-sm text-emerald-700">Click on skills below to add them to your assessment</p>
          </div>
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
            Generate Skills
          </Button>
        </div>
      ) : null}
    </div>
  );
}
