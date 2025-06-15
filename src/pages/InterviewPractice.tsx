
import React, { useState } from 'react';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
import VideoInterviewPractice from '@/components/interview/VideoInterviewPractice';
import ChatInterviewPractice from '@/components/interview/ChatInterviewPractice';
import PageTagline from '@/components/common/PageTagline';
import InterviewModeSelection from '@/components/interview/InterviewModeSelection';
import PracticeTopics from '@/components/interview/PracticeTopics';
import QuickTips from '@/components/interview/QuickTips';
import { Button } from '@/components/ui/button';

const InterviewPractice = () => {
  const [selectedMode, setSelectedMode] = useState<'video' | 'chat' | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  const handleModeSelect = (mode: 'video' | 'chat') => {
    setSelectedMode(mode);
    setShowDemo(false);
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
                className="mt-4 border-2 border-purple-300 text-purple-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-700 shadow-md transition-all"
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
            <ChatInterviewPractice onBack={handleBackToModes} />
          )}
        </>
      )}
    </div>
  );
};

export default InterviewPractice;
