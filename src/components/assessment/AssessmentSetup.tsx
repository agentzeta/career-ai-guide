
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAIOrchestrator } from "@/hooks/useAIOrchestrator";
import { Loader2 } from "lucide-react";
import GoalsSection from "./GoalsSection";
import AISkillsSuggestions from "./AISkillsSuggestions";
import SkillsSection from "./SkillsSection";
import ContextSection from "./ContextSection";
import SelectionSummary from "./SelectionSummary";
import TechnicalSkillsSection from "./TechnicalSkillsSection";

interface AssessmentSetupProps {
  onSetupComplete: (criteria: string[]) => void;
}

export default function AssessmentSetup({ onSetupComplete }: AssessmentSetupProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingSkills, setIsGeneratingSkills] = useState(false);
  const [showAISkills, setShowAISkills] = useState(false);
  const [technicalSkills, setTechnicalSkills] = useState({
    leetcodeScore: "",
    githubProfile: "",
    mediumProfile: "",
    substackProfile: "",
    youtubeChannel: "",
    kaggleChallenges: [] as string[],
    otherChallenges: ""
  });
  const { analyzeSkills } = useAIOrchestrator();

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
          .slice(0, 10);
        setSuggestedSkills(skillsList);
        setShowAISkills(true);
      }
    } catch (error) {
      console.error('Error generating skill suggestions:', error);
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

  const handleAddCustomGoal = (goal: string) => {
    setSelectedGoals(prev => [...prev, goal]);
  };

  const handleAddCustomSkill = (skill: string) => {
    setSelectedSkills(prev => [...prev, skill]);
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

      // Include technical profiles in the assessment criteria generation
      const technicalProfiles = [];
      if (technicalSkills.leetcodeScore) technicalProfiles.push(`LeetCode Score: ${technicalSkills.leetcodeScore}`);
      if (technicalSkills.githubProfile) technicalProfiles.push(`GitHub Profile: ${technicalSkills.githubProfile}`);
      if (technicalSkills.mediumProfile) technicalProfiles.push(`Medium Profile: ${technicalSkills.mediumProfile}`);
      if (technicalSkills.substackProfile) technicalProfiles.push(`Substack Profile: ${technicalSkills.substackProfile}`);
      if (technicalSkills.youtubeChannel) technicalProfiles.push(`YouTube Channel: ${technicalSkills.youtubeChannel}`);
      if (technicalSkills.kaggleChallenges.length > 0) technicalProfiles.push(`Kaggle Challenges: ${technicalSkills.kaggleChallenges.join(', ')}`);
      if (technicalSkills.otherChallenges) technicalProfiles.push(`Other Challenges: ${technicalSkills.otherChallenges}`);

      if (technicalProfiles.length > 0) {
        prompt += ` and technical profiles/achievements: ${technicalProfiles.join('; ')}`;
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
- Technical achievements and coding skills (if applicable)
- Content creation and public speaking abilities (if applicable)
- Competition performance and problem-solving skills (if applicable)

Ensure the assessment includes evaluation of their technical profiles, GitHub activity analysis, LeetCode performance review, content quality assessment, and any other provided technical achievements.

Return as a JSON array of strings, each being a specific, measurable assessment criterion. Make them detailed and comprehensive.

Example format: ["Advanced JavaScript and React proficiency with state management", "Strategic product thinking and roadmap planning", "Executive-level communication and stakeholder management", "GitHub code quality and contribution analysis", "LeetCode problem-solving efficiency and algorithmic thinking"]`;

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

  const canProceed = selectedGoals.length > 0 || selectedSkills.length > 0 || chatInput.trim() || 
    Object.values(technicalSkills).some(value => Array.isArray(value) ? value.length > 0 : value.trim());

  if (isGenerating) {
    return (
      <Card className="max-w-2xl mx-auto p-8 border border-gray-200 shadow-sm">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Generating Assessment Criteria</h3>
          <p className="text-gray-600 font-light">
            Creating comprehensive evaluation criteria based on your goals and technical profiles...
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
          <GoalsSection
            selectedGoals={selectedGoals}
            onGoalToggle={handleGoalToggle}
            onAddCustomGoal={handleAddCustomGoal}
          />

          <SkillsSection
            selectedSkills={selectedSkills}
            onSkillToggle={handleSkillToggle}
            onAddCustomSkill={handleAddCustomSkill}
          />

          <AISkillsSuggestions
            selectedGoals={selectedGoals}
            selectedSkills={selectedSkills}
            suggestedSkills={suggestedSkills}
            isGeneratingSkills={isGeneratingSkills}
            showAISkills={showAISkills}
            onSkillToggle={handleSkillToggle}
            onRefreshSuggestions={generateSkillSuggestions}
          />

          <TechnicalSkillsSection
            data={technicalSkills}
            onChange={setTechnicalSkills}
          />

          <ContextSection
            chatInput={chatInput}
            onChatInputChange={setChatInput}
          />

          <SelectionSummary
            selectedGoals={selectedGoals}
            selectedSkills={selectedSkills}
            chatInput={chatInput}
          />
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
            We'll create a comprehensive assessment tailored to your goals, skills, and technical achievements
          </p>
        </div>
      </div>
    </Card>
  );
}
