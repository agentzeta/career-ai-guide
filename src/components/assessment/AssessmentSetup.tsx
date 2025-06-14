
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAIOrchestrator } from "@/hooks/useAIOrchestrator";
import { Loader2, Plus, MessageSquare, Sparkles, RefreshCw } from "lucide-react";

interface AssessmentSetupProps {
  onSetupComplete: (criteria: string[]) => void;
}

export default function AssessmentSetup({ onSetupComplete }: AssessmentSetupProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [showGoalInput, setShowGoalInput] = useState(false);
  const [showSkillInput, setShowSkillInput] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingSkills, setIsGeneratingSkills] = useState(false);
  const [showAISkills, setShowAISkills] = useState(false);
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

  // Auto-generate skills based on selected goals
  useEffect(() => {
    if (selectedGoals.length > 0) {
      generateSkillSuggestions();
    } else {
      setSuggestedSkills([]);
      setShowAISkills(false);
    }
  }, [selectedGoals]);

  const generateSkillSuggestions = async () => {
    setIsGeneratingSkills(true);
    try {
      const goalsText = selectedGoals.join(', ');
      const prompt = `Based on these career goals: ${goalsText}, suggest 8-10 specific skill areas that would be most important to assess for someone pursuing these goals. Focus on both technical and soft skills that are essential for success. Return as a simple comma-separated list of skills.`;
      
      const response = await analyzeSkills({ prompt }, 'Skill Suggestions');
      
      if (response?.analysis) {
        const skillsList = response.analysis
          .split(',')
          .map(skill => skill.trim())
          .filter(skill => skill.length > 0)
          .slice(0, 10); // Limit to 10 suggestions
        setSuggestedSkills(skillsList);
        setShowAISkills(true);
      }
    } catch (error) {
      console.error('Error generating skill suggestions:', error);
      // Fallback suggestions based on common goals
      const fallbackSkills = [
        "Leadership Development",
        "Technical Expertise",
        "Communication Skills",
        "Strategic Planning",
        "Team Management",
        "Problem-Solving Abilities",
        "Industry Knowledge",
        "Innovation & Creativity"
      ];
      setSuggestedSkills(fallbackSkills);
      setShowAISkills(true);
    } finally {
      setIsGeneratingSkills(false);
    }
  };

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
      setShowGoalInput(false);
    }
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills(prev => [...prev, customSkill.trim()]);
      setCustomSkill("");
      setShowSkillInput(false);
    }
  };

  const generateComprehensiveCriteria = async () => {
    setIsGenerating(true);
    try {
      const goalsText = selectedGoals.join(', ');
      const skillsText = selectedSkills.join(', ');
      const chatText = chatInput.trim();

      let prompt = `Based on the following career goals: ${goalsText} and focus areas: ${skillsText}`;
      
      if (chatText) {
        prompt += ` and additional context: ${chatText}`;
      }

      prompt += `, generate a comprehensive list of 15-20 specific assessment criteria that would thoroughly evaluate someone's readiness and suitability for these goals.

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
      
      if (response?.analysis) {
        try {
          const jsonMatch = response.analysis.match(/\[[\s\S]*\]/);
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

  const canProceed = selectedGoals.length > 0 || selectedSkills.length > 0 || chatInput.trim();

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

        <div className="space-y-8">
          {/* Career Goals Section */}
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

          {/* AI-Generated Skills Section */}
          {selectedGoals.length > 0 && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
                  <h3 className="text-lg font-medium text-purple-900">
                    AI-Suggested Skills for Your Goals
                  </h3>
                </div>
                {!isGeneratingSkills && showAISkills && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={generateSkillSuggestions}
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
                        onClick={() => handleSkillToggle(skill)}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* Standard Skills Section */}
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
                  onClick={() => handleSkillToggle(skill)}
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

          {/* Open Chat Field */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <MessageSquare className="w-5 h-5 text-blue-600 mr-2" />
              <Label className="text-base font-medium text-gray-900">
                Tell us more about your situation (Optional)
              </Label>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Describe your current role, industry, specific challenges, or anything else that would help us create a more personalized assessment.
            </p>
            <Textarea
              placeholder="e.g., I'm a software engineer looking to transition into product management, or I'm an entrepreneur in the fintech space wanting to improve my leadership skills..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="min-h-[100px] resize-none"
              rows={4}
            />
          </div>

          {(selectedGoals.length > 0 || selectedSkills.length > 0 || chatInput.trim()) && (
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
                {chatInput.trim() && (
                  <div>
                    <span className="text-sm text-gray-600">Additional context: </span>
                    <span className="text-sm text-gray-900">{chatInput.substring(0, 100)}{chatInput.length > 100 ? '...' : ''}</span>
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
