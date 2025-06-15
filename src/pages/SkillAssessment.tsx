
import React, { useState } from "react";
import AppLayout from '@/components/AppLayout';
import BlankSlateSection from "@/components/assessment/BlankSlateSection";
import AssessmentModeSelection from "@/components/assessment/AssessmentModeSelection";
import AssessmentInterface from "@/components/assessment/AssessmentInterface";
import AssessmentResults from "@/components/assessment/AssessmentResults";
import CertificationsSection from "@/components/assessment/CertificationsSection";
import PreviewButton from "@/components/ui/preview-button";
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';

const SkillAssessment = () => {
  const [mode, setMode] = useState<"chat" | "video" | "questionnaire">("questionnaire");
  const [assessmentCriteria, setAssessmentCriteria] = useState<string[]>([]);
  const [certifications, setCertifications] = useState<string[]>([]);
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
    return (
      <AppLayout>
        <div className="min-h-screen">
          <BlankSlateSection 
            onSetupComplete={(criteria) => {
              setAssessmentCriteria(criteria);
              setHasCompletedSetup(true);
            }} 
          />
          <div className="max-w-4xl mx-auto px-4 py-8">
            <CertificationsSection
              certifications={certifications}
              onCertificationsChange={setCertifications}
            />
          </div>
        </div>
        <PreviewButton />
      </AppLayout>
    );
  }

  if (!hasAssessmentData) {
    return (
      <AppLayout>
        <div className="min-h-screen">
          <AssessmentModeSelection
            assessmentCriteria={assessmentCriteria}
            mode={mode}
            setMode={setMode}
            onBack={() => setHasCompletedSetup(false)}
            onStartAssessment={() => setHasAssessmentData(true)}
          />
        </div>
        <PreviewButton />
      </AppLayout>
    );
  }

  if (showResults) {
    return (
      <AppLayout>
        <div className="min-h-screen">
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
        <PreviewButton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen">
        <AssessmentInterface
          mode={mode}
          assessmentCriteria={assessmentCriteria}
          onComplete={handleAssessmentComplete}
        />
      </div>
      <PreviewButton />
    </AppLayout>
  );
};

export default SkillAssessment;
