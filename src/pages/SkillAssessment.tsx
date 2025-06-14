
import React, { useState } from "react";
import Navigation from '@/components/Navigation';
import AssessmentSetup from "@/components/assessment/AssessmentSetup";
import AssessmentModeSelector from "@/components/assessment/AssessmentModeSelector";
import AssessmentChat from "@/components/assessment/AssessmentChat";
import AssessmentVideoInterview from "@/components/assessment/AssessmentVideoInterview";
import AssessmentQuestionnaire from "@/components/assessment/AssessmentQuestionnaire";
import AssessmentResults from "@/components/assessment/AssessmentResults";
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';
import { 
  Target, 
  TrendingUp, 
  Clock, 
  Award,
  Code,
  Users,
  MessageSquare,
  BarChart3,
  Brain,
  ArrowLeft
} from 'lucide-react';

const SkillAssessment = () => {
  const [mode, setMode] = useState<"chat" | "video" | "questionnaire">("questionnaire");
  const [assessmentCriteria, setAssessmentCriteria] = useState<string[]>([]);
  const [hasCompletedSetup, setHasCompletedSetup] = useState(false);
  const [hasAssessmentData, setHasAssessmentData] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [assessmentResponses, setAssessmentResponses] = useState<any>(null);
  const { analyzeSkills, loading } = useAIOrchestrator();

  // Mock results data - in production, this would come from AI analysis
  const mockResults = {
    overallScore: 78,
    industryPercentile: 82,
    skillResults: [
      {
        name: "Technical Proficiency",
        score: 85,
        industryPercentile: 88,
        summary: "Strong technical foundation with excellent problem-solving abilities. Demonstrates proficiency in modern frameworks and follows best practices consistently.",
        strengths: [
          "Advanced knowledge of React and TypeScript",
          "Strong understanding of software architecture patterns",
          "Excellent debugging and optimization skills"
        ],
        improvements: [
          "Could benefit from more experience with cloud platforms",
          "Consider learning additional testing frameworks",
          "Explore advanced performance optimization techniques"
        ]
      },
      {
        name: "Communication Skills",
        score: 72,
        industryPercentile: 75,
        summary: "Good communication abilities with room for growth in technical presentation and stakeholder management scenarios.",
        strengths: [
          "Clear and concise written communication",
          "Active listening skills",
          "Good at explaining complex concepts simply"
        ],
        improvements: [
          "Practice public speaking and presentation skills",
          "Work on assertiveness in team discussions",
          "Develop skills in conflict resolution"
        ]
      },
      {
        name: "Leadership Potential",
        score: 68,
        industryPercentile: 70,
        summary: "Shows emerging leadership qualities with potential for growth. Demonstrates good collaboration skills and team orientation.",
        strengths: [
          "Natural mentoring abilities",
          "Strong team collaboration",
          "Good project coordination skills"
        ],
        improvements: [
          "Develop strategic thinking capabilities",
          "Practice decision-making under pressure",
          "Build experience in managing larger teams"
        ]
      }
    ]
  };

  const BlankSlate = () => (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Skill Assessment</h1>
            <p className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto">
              Take our comprehensive AI-powered assessment to evaluate your current skills and identify areas for growth.
            </p>
          </div>
          
          <AssessmentSetup onSetupComplete={(criteria) => {
            setAssessmentCriteria(criteria);
            setHasCompletedSetup(true);
          }} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Code className="w-8 h-8 text-gray-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Technical Skills</h3>
              <p className="text-sm text-gray-600 font-light">Programming, frameworks, tools</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Users className="w-8 h-8 text-gray-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Leadership</h3>
              <p className="text-sm text-gray-600 font-light">Team management, mentoring</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <MessageSquare className="w-8 h-8 text-gray-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Communication</h3>
              <p className="text-sm text-gray-600 font-light">Presentation, writing</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const AssessmentModeSelection = () => (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => setHasCompletedSetup(false)}
              className="mb-4 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Setup
            </Button>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Choose Assessment Method</h1>
            <p className="text-lg text-gray-600 font-light">
              Select how you'd like to be assessed on the following criteria:
            </p>
          </div>

          <Card className="p-6 border border-gray-200 shadow-sm mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Assessment Criteria</h3>
            <div className="flex flex-wrap gap-2">
              {assessmentCriteria.map((criterion, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-gray-300 text-gray-900"
                >
                  {criterion}
                </Badge>
              ))}
            </div>
          </Card>
          
          <Card className="p-8 border border-gray-200 shadow-sm">
            <AssessmentModeSelector mode={mode} setMode={setMode} />
            
            <div className="mt-8">
              <Button 
                size="lg"
                className="w-full bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
                onClick={() => setHasAssessmentData(true)}
              >
                Start Assessment
              </Button>
              <p className="text-sm text-gray-500 mt-3 text-center">
                15-30 minutes • Personalized analysis • Career recommendations
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );

  const handleAssessmentComplete = async (responses: any) => {
    setAssessmentResponses(responses);
    
    // In production, you would call the AI service here
    // const result = await analyzeSkills(responses, assessmentCriteria.join(', '));
    
    // For now, simulate the analysis
    setTimeout(() => {
      setShowResults(true);
    }, 2000);
  };

  if (!hasCompletedSetup) {
    return <BlankSlate />;
  }

  if (!hasAssessmentData) {
    return <AssessmentModeSelection />;
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <main className="pt-20 pb-16">
          <div className="max-w-6xl mx-auto px-4">
            <AssessmentResults
              overallScore={mockResults.overallScore}
              industryPercentile={mockResults.industryPercentile}
              skillResults={mockResults.skillResults}
              assessmentType={assessmentCriteria.join(', ')}
              onRetakeAssessment={() => {
                setShowResults(false);
                setHasAssessmentData(false);
                setHasCompletedSetup(false);
              }}
            />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Taking Your Assessment</h1>
            <p className="text-lg text-gray-600 font-light">
              Answer thoughtfully - your responses help us provide personalized insights
            </p>
            <div className="flex justify-center mt-6">
              <Badge variant="outline" className="border-gray-300 text-gray-900">
                Assessing: {assessmentCriteria.join(', ')}
              </Badge>
            </div>
          </div>

          {/* Assessment Interface */}
          <div className="mb-8">
            {mode === "chat" && (
              <AssessmentChat onComplete={handleAssessmentComplete} />
            )}
            {mode === "video" && (
              <AssessmentVideoInterview onComplete={handleAssessmentComplete} />
            )}
            {mode === "questionnaire" && (
              <AssessmentQuestionnaire 
                onComplete={handleAssessmentComplete}
                assessmentCriteria={assessmentCriteria}
              />
            )}
          </div>

          {/* Progress indicator */}
          <Card className="p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 font-light">Assessment Progress</span>
              <span className="text-sm text-gray-600 font-light">~15 minutes remaining</span>
            </div>
            <Progress value={35} className="h-2" />
          </Card>
        </div>
      </main>
    </div>
  );
};

export default SkillAssessment;
