import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAIOrchestrator } from "@/hooks/useAIOrchestrator";
import { Loader2, Plus } from "lucide-react";

interface AssessmentSetupProps {
  onSetupComplete: (criteria: string[]) => void;
}

export default function AssessmentSetup({ onSetupComplete }: AssessmentSetupProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { analyzeSkills } = useAIOrchestrator();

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

  const handleGoalToggle = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleAddCustomGoal = () => {
    if (customGoal.trim() && !selectedGoals.includes(customGoal.trim())) {
      setSelectedGoals(prev => [...prev, customGoal.trim()]);
      setCustomGoal("");
    }
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills(prev => [...prev, customSkill.trim()]);
      setCustomSkill("");
    }
  };

  const generateComprehensiveCriteria = async () => {
    setIsGenerating(true);
    try {
      const goalsText = selectedGoals.join(', ');
      const skillsText = selectedSkills.join(', ');

      const prompt = `Based on the following career goals: ${goalsText} and focus areas: ${skillsText}, generate a comprehensive list of 15-20 specific assessment criteria that would thoroughly evaluate someone's readiness and suitability for these goals.

For each criterion, consider:
- Technical competencies required
- Soft skills and behavioral traits
- Industry-specific knowledge
- Leadership and collaboration abilities  
- Communication and presentation skills
- Strategic thinking and problem-solving
- Adaptability and learning agility
- Project management and execution
- Domain expertise depth
- Professional maturity and experience

Return as a JSON array of strings, each being a specific, measurable assessment criterion. Make them detailed and comprehensive.

Example format: ["Advanced JavaScript and React proficiency with state management", "Strategic product thinking and roadmap planning", "Executive-level communication and stakeholder management"]`;

      const response = await analyzeSkills({ prompt }, 'Comprehensive Assessment Criteria');
      
      if (response.data?.analysis) {
        try {
          const jsonMatch = response.data.analysis.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            const criteria = JSON.parse(jsonMatch[0]);
            onSetupComplete(criteria);
          } else {
            onSetupComplete(getFallbackCriteria());
          }
        } catch (parseError) {
          console.error('Error parsing criteria:', parseError);
          onSetupComplete(getFallbackCriteria());
        }
      } else {
        onSetupComplete(getFallbackCriteria());
      }
    } catch (error) {
      console.error('Error generating criteria:', error);
      onSetupComplete(getFallbackCriteria());
    } finally {
      setIsGenerating(false);
    }
  };

  const getFallbackCriteria = (): string[] => [
    "Technical expertise and hands-on experience",
    "Leadership potential and team management skills",
    "Communication and presentation abilities",
    "Strategic thinking and business acumen",
    "Problem-solving and analytical skills",
    "Adaptability and learning agility",
    "Project management and execution",
    "Industry knowledge and domain expertise"
  ];

  const canProceed = selectedGoals.length > 0 && selectedSkills.length > 0;

  if (isGenerating) {
    return (
      <Card className="max-w-2xl mx-auto p-8 border border-gray-200 shadow-sm">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Generating Assessment Criteria</h3>
          <p className="text-gray-600 font-light">
            Creating comprehensive evaluation criteria based on your goals...
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto p-8 border border-gray-200 shadow-sm">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-light text-gray-900 mb-4">Setup Your Assessment</h2>
          <p className="text-gray-600 font-light">
            Tell us about your goals and areas of focus to create a personalized assessment
          </p>
        </div>

        <div className="space-y-6">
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
                  onClick={() => handleGoalToggle(goal)}
                >
                  {goal}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Something else? Type your custom goal..."
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCustomGoal()}
                className="flex-1"
              />
              <Button
                onClick={handleAddCustomGoal}
                disabled={!customGoal.trim()}
                variant="outline"
                size="sm"
                className="px-3"
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>

          <div>
            <Label className="text-base font-medium text-gray-900 mb-4 block">
              Which skills and areas would you like to be assessed on? (Select all that apply)
            </Label>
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
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Something else? Type your custom skill area..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                className="flex-1"
              />
              <Button
                onClick={handleAddCustomSkill}
                disabled={!customSkill.trim()}
                variant="outline"
                size="sm"
                className="px-3"
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {(selectedGoals.length > 0 || selectedSkills.length > 0) && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-3">Your Selection:</h3>
              <div className="space-y-2">
                {selectedGoals.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600">Goals: </span>
                    <span className="text-sm text-gray-900">{selectedGoals.join(', ')}</span>
                  </div>
                )}
                {selectedSkills.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600">Skills: </span>
                    <span className="text-sm text-gray-900">{selectedSkills.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <Button
            onClick={generateComprehensiveCriteria}
            disabled={!canProceed}
            size="lg"
            className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
          >
            Generate Personalized Assessment
          </Button>
          <p className="text-sm text-gray-500 mt-3">
            We'll create a comprehensive assessment tailored to your goals and focus areas
          </p>
        </div>
      </div>
    </Card>
  );
}
