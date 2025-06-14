
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import CurriculumBuilder from "@/components/learning-path/CurriculumBuilder";
import ProgressTracker from "@/components/learning-path/ProgressTracker";
import AssessmentResults from "@/components/learning-path/AssessmentResults";
import LearningPathModule from "@/components/learning-path/LearningPathModule";
import LearningPathEmptyState from "@/components/learning-path/LearningPathEmptyState";

const LearningPath = () => {
  const navigate = useNavigate();
  const [hasData, setHasData] = useState(false);
  const [showCurriculumBuilder, setShowCurriculumBuilder] = useState(false);
  const [hasAssessmentResults, setHasAssessmentResults] = useState(true);

  // Mock assessment results - would come from actual user data
  const assessmentResults = {
    overallScore: 78,
    industryPercentile: 82,
    topSkills: ['React', 'TypeScript', 'Problem Solving'],
    improvementAreas: ['System Design', 'Leadership', 'Cloud Architecture'],
    recommendedPath: 'Full-Stack Developer to Tech Lead',
    estimatedTimeframe: '8-12 months'
  };

  const pathData = {
    title: "Full-Stack Developer Path",
    description: "Complete learning journey to become a professional full-stack developer",
    progress: 45,
    estimatedTime: "6 months",
    modules: [
      {
        id: 1,
        title: "Frontend Fundamentals",
        description: "HTML, CSS, JavaScript basics",
        status: "completed" as const,
        duration: "4 weeks",
        lessons: 12
      },
      {
        id: 2,
        title: "React Development",
        description: "Modern React with hooks and state management",
        status: "in-progress" as const,
        duration: "6 weeks",
        lessons: 18
      },
      {
        id: 3,
        title: "Backend with Node.js",
        description: "Server-side development with Express",
        status: "locked" as const,
        duration: "5 weeks",
        lessons: 15
      },
      {
        id: 4,
        title: "Database Design",
        description: "SQL and NoSQL database fundamentals",
        status: "locked" as const,
        duration: "3 weeks",
        lessons: 10
      }
    ]
  };

  if (!hasAssessmentResults) {
    return <LearningPathEmptyState onTakeAssessment={() => navigate('/skills')} />;
  }

  const totalLessons = pathData.modules.reduce((sum, module) => sum + module.lessons, 0);
  const completedLessons = pathData.modules
    .filter(module => module.status === 'completed')
    .reduce((sum, module) => sum + module.lessons, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-light text-gray-900 mb-4">Your Learning Journey</h1>
        <p className="text-xl text-purple-600 font-medium mb-4">
          Ace your career one step at a time
        </p>
        <p className="text-lg text-gray-600 font-light">
          Based on your assessment results, here's your personalized path to success
        </p>
      </div>

      {/* Assessment Results Section */}
      <AssessmentResults
        assessmentResults={assessmentResults}
        onCreatePath={() => setShowCurriculumBuilder(true)}
        onRetakeAssessment={() => navigate('/skills')}
      />

      {/* Progress Tracker - only show if user has started a path */}
      {hasData && (
        <ProgressTracker
          totalLessons={55}
          completedLessons={12}
          currentStreak={7}
          weeklyGoal={5}
          weeklyProgress={3}
        />
      )}

      {/* Curriculum Builder or Default Path */}
      {showCurriculumBuilder ? (
        <CurriculumBuilder />
      ) : hasData ? (
        <div className="space-y-6">
          {pathData.modules.map((module) => (
            <LearningPathModule key={module.id} module={module} />
          ))}
        </div>
      ) : (
        <Card className="max-w-lg mx-auto mb-12 p-8 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 text-gray-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Ready to Start Learning?
          </h3>
          <p className="text-gray-600 mb-6 font-light">
            Based on your assessment, we'll create a personalized curriculum just for you.
          </p>
          <Button
            className="bg-black text-white hover:bg-gray-800 px-6 py-2"
            onClick={() => {
              setShowCurriculumBuilder(true);
              setHasData(true);
            }}
          >
            Generate My Learning Path
          </Button>
        </Card>
      )}

      {/* Call to Action */}
      <div className="text-center pt-8 border-t border-gray-200">
        <Button
          size="lg"
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
          onClick={() => navigate('/interview')}
        >
          Practice Interview Skills
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <p className="text-sm text-gray-500 mt-2">Ready to test your knowledge with AI interviews</p>
      </div>
    </div>
  );
};

export default LearningPath;
