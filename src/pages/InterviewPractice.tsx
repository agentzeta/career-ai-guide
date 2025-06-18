
import React, { useState } from 'react';
import InterviewPracticeHeader from '@/components/interview/InterviewPracticeHeader';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
import VideoInterviewPractice from '@/components/interview/VideoInterviewPractice';
import ChatInterviewPractice from '@/components/interview/ChatInterviewPractice';
import PageTagline from '@/components/common/PageTagline';
import InterviewModeSelection from '@/components/interview/InterviewModeSelection';
import PracticeTopics from '@/components/interview/PracticeTopics';
import QuickTips from '@/components/interview/QuickTips';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import SubNavigation from '@/components/common/SubNavigation';
import CallToAction from '@/components/common/CallToAction';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

type InterviewStep = 'overview' | 'mode-selection' | 'practice' | 'demo';

const InterviewPractice = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<InterviewStep>('overview');
  const [selectedMode, setSelectedMode] = useState<'video' | 'chat' | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  const subNavItems = [
    { id: 'overview', label: 'Overview', completed: false },
    { id: 'mode-selection', label: 'Choose Mode', completed: selectedMode !== null },
    { id: 'practice', label: 'Practice Session', completed: false },
    { id: 'demo', label: 'View Demo', completed: false }
  ];

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Interview Practice', current: true }
  ];

  const handleModeSelect = (mode: 'video' | 'chat') => {
    setSelectedMode(mode);
    setCurrentStep('practice');
    setShowDemo(false);
  };

  const handleBackToModes = () => {
    setCurrentStep('mode-selection');
    setShowDemo(false);
  };

  if (currentStep === 'practice' && selectedMode) {
    return (
      <div className="space-y-6">
        <PageTagline />
        <InterviewPracticeHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: `${selectedMode === 'video' ? 'Video' : 'Chat'} Practice`, current: true }]}
          onStepBack={handleBackToModes}
        />
        {selectedMode === 'video' && (
          <VideoInterviewPractice onBack={handleBackToModes} />
        )}
        {selectedMode === 'chat' && (
          <ChatInterviewPractice onBack={handleBackToModes} />
        )}
      </div>
    );
  }

  if (currentStep === 'demo' || showDemo) {
    return (
      <div className="space-y-6">
        <PageTagline />
        <InterviewPracticeHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: 'Demo', current: true }]}
          onStepBack={() => {
            setCurrentStep('overview');
            setShowDemo(false);
          }}
        />
        <VideoInterviewDemo onBack={() => {
          setCurrentStep('overview');
          setShowDemo(false);
        }} />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <PageTagline />
      <InterviewPracticeHeader />
      
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <SubNavigation 
        items={subNavItems}
        activeItem={currentStep}
        onItemSelect={(itemId) => {
          if (itemId === 'mode-selection') {
            setCurrentStep('mode-selection');
          } else if (itemId === 'demo') {
            setCurrentStep('demo');
            setShowDemo(true);
          } else {
            setCurrentStep(itemId as InterviewStep);
          }
        }}
      />
      
      {currentStep === 'overview' && (
        <>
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
                onClick={() => {
                  setCurrentStep('demo');
                  setShowDemo(true);
                }}
                className="mt-4 border-2 border-purple-300 text-purple-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-700 shadow-md transition-all"
              >
                View Demo
              </Button>
            </div>
          </div>
        </>
      )}

      {currentStep === 'mode-selection' && (
        <InterviewModeSelection onModeSelect={handleModeSelect} />
      )}

      {/* Call to Action */}
      <CallToAction
        title="Ready to Excel in Your Next Interview?"
        description="Practice with AI-powered mock interviews and get real-time feedback to boost your confidence and performance."
        primaryAction={{
          label: "Start Practice Session",
          onClick: () => setCurrentStep('mode-selection')
        }}
        secondaryAction={{
          label: "View Demo First",
          onClick: () => {
            setCurrentStep('demo');
            setShowDemo(true);
          }
        }}
      />
    </div>
  );
};

export default InterviewPractice;
