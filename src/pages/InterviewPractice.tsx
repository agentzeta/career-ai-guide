
import React, { useState } from 'react';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
import VideoInterviewPractice from '@/components/interview/VideoInterviewPractice';
import PageTagline from '@/components/common/PageTagline';
import InterviewModeSelection from '@/components/interview/InterviewModeSelection';
import PracticeTopics from '@/components/interview/PracticeTopics';
import QuickTips from '@/components/interview/QuickTips';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle } from 'lucide-react';

const InterviewPractice = () => {
  const [selectedMode, setSelectedMode] = useState<'video' | 'chat' | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  const handleModeSelect = (mode: 'video' | 'chat') => {
    setSelectedMode(mode);
    if (mode === 'video') {
      setShowDemo(false); // Go directly to real interview
    }
  };

  const handleBackToModes = () => {
    setSelectedMode(null);
    setShowDemo(false);
  };

  return (
    <div className="space-y-12">
      <PageTagline />
      
      {!selectedMode ? (
        <>
          {/* Header Section */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-light text-slate-900">Interview Practice</h1>
            <p className="text-xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed">
              Master your interview skills with AI-powered practice sessions. Get real-time feedback and build confidence.
            </p>
          </div>

          {/* Interview Mode Selection */}
          <InterviewModeSelection onModeSelect={handleModeSelect} />

          {/* Practice Topics */}
          <PracticeTopics />

          {/* Quick Tips */}
          <QuickTips />

          {/* Demo Video Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-light text-slate-900 mb-4">See It In Action</h2>
              <p className="text-slate-600 font-light">Watch how our AI-powered interview practice works</p>
              <Button 
                variant="outline" 
                onClick={() => setShowDemo(true)}
                className="mt-4"
              >
                View Demo
              </Button>
            </div>
            
            {showDemo && (
              <VideoInterviewDemo onBack={() => setShowDemo(false)} />
            )}
          </div>
        </>
      ) : (
        <>
          {/* Interview Interface */}
          {selectedMode === 'video' && (
            <VideoInterviewPractice onBack={handleBackToModes} />
          )}
          
          {selectedMode === 'chat' && (
            <Card className="p-10 text-center shadow-sm border-slate-200">
              <div className="space-y-6">
                <MessageCircle className="w-16 h-16 text-slate-600 mx-auto" />
                <h3 className="text-3xl font-light text-slate-900">Chat Interview</h3>
                <p className="text-slate-600 font-light max-w-md mx-auto leading-relaxed">
                  Interactive chat-based interview practice is coming soon. This will provide instant feedback and detailed analysis.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button 
                    variant="outline" 
                    onClick={handleBackToModes}
                    className="border-slate-300 text-slate-700 hover:bg-slate-50 font-light"
                  >
                    ← Back to Practice Modes
                  </Button>
                  <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 font-light">
                    Get Notified When Available
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default InterviewPractice;
