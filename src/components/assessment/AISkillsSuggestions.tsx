
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, RefreshCw, Brain, Target, Zap } from "lucide-react";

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
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-8 shadow-xl relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-4 right-4 opacity-10">
        <Sparkles className="w-16 h-16 text-blue-600" />
      </div>
      <div className="absolute bottom-4 left-4 opacity-5">
        <Target className="w-20 h-20 text-purple-600" />
      </div>
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mr-4 shadow-lg">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2 flex items-center">
              <Zap className="w-6 h-6 mr-2 text-yellow-500" />
              AI-Powered Skills Recommendations
            </h3>
            <p className="text-base text-blue-700 font-medium">
              Personalized skills based on your career goals using advanced AI analysis
            </p>
          </div>
        </div>
        {!isGeneratingSkills && showAISkills && suggestedSkills.length > 0 && (
          <Button
            variant="outline"
            size="lg"
            onClick={onRefreshSuggestions}
            className="border-blue-300 text-blue-700 hover:bg-blue-100 hover:border-blue-400 transition-all duration-200 font-semibold"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Generate New
          </Button>
        )}
      </div>
      
      {isGeneratingSkills ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="relative mb-6">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
              <div className="absolute inset-0 w-12 h-12 mx-auto border-4 border-blue-200 rounded-full animate-pulse"></div>
            </div>
            <h4 className="text-xl font-bold text-blue-800 mb-3">
              🚀 AI is analyzing your goals...
            </h4>
            <p className="text-base text-blue-700 font-medium mb-2">
              Generating personalized skill recommendations
            </p>
            <p className="text-sm text-blue-600">
              This may take a few moments while we process your career objectives
            </p>
          </div>
        </div>
      ) : showAISkills && suggestedSkills.length > 0 ? (
        <div>
          <div className="mb-6 p-6 bg-white rounded-xl border-2 border-blue-200 shadow-sm">
            <h4 className="text-lg font-bold text-blue-900 mb-3 flex items-center">
              <Target className="w-5 h-5 mr-2 text-green-600" />
              🎯 Recommended Skills for Your Career Goals
            </h4>
            <p className="text-base text-blue-700 font-medium">
              Click on any skill below to add it to your assessment profile
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestedSkills.map((skill) => (
              <Badge
                key={skill}
                variant={selectedSkills.includes(skill) ? "default" : "outline"}
                className={`cursor-pointer justify-center py-6 px-6 transition-all duration-300 text-base font-semibold rounded-xl border-2 min-h-[80px] flex items-center text-center relative overflow-hidden ${
                  selectedSkills.includes(skill)
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-blue-600 shadow-xl transform scale-105 hover:scale-110'
                    : 'border-blue-300 text-blue-800 hover:border-blue-500 hover:bg-blue-100 hover:shadow-lg hover:scale-105 bg-white'
                }`}
                onClick={() => onSkillToggle(skill)}
              >
                {selectedSkills.includes(skill) && (
                  <div className="absolute top-2 right-2">
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </div>
                )}
                {skill}
              </Badge>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-blue-100 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700 text-center font-medium">
              💡 <strong>Pro Tip:</strong> Selected skills will be included in your personalized assessment
            </p>
          </div>
        </div>
      ) : selectedGoals.length > 0 && !isGeneratingSkills ? (
        <div className="text-center py-12">
          <div className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-xl">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h4 className="text-xl font-bold text-blue-900 mb-4">
            🚀 Ready to Generate AI-Powered Skills?
          </h4>
          <p className="text-base text-blue-700 mb-6 font-medium max-w-md mx-auto">
            Let our AI analyze your career goals and suggest the most important skills for your success
          </p>
          <Button
            onClick={onRefreshSuggestions}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            Generate AI Skills Now
          </Button>
          <p className="text-sm text-blue-600 mt-4 font-medium">
            ✨ Powered by advanced career intelligence
          </p>
        </div>
      ) : null}
    </div>
  );
}
