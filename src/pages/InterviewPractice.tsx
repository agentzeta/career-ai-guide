
import React, { useState } from 'react';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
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
          <InterviewModeSelection onModeSelect={setSelectedMode} />

          {/* Practice Topics */}
          <PracticeTopics />

          {/* Quick Tips */}
          <QuickTips />

          {/* Demo Video Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-light text-slate-900 mb-4">See It In Action</h2>
              <p className="text-slate-600 font-light">Watch how our AI-powered interview practice works</p>
            </div>
            <VideoInterviewDemo />
          </div>
        </>
      ) : (
        <>
          {/* Back Button */}
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => setSelectedMode(null)}
              className="mb-4 border-slate-300 text-slate-700 hover:bg-slate-50 font-light"
            >
              ← Back to Practice Modes
            </Button>
            <Badge variant="secondary" className="text-lg px-6 py-3 bg-slate-100 text-slate-700 font-light">
              {selectedMode === 'video' ? 'Video Interview Mode' : 'Chat Interview Mode'}
            </Badge>
          </div>
          
          {/* Interview Interface */}
          {selectedMode === 'video' && <VideoInterviewDemo />}
          
          {selectedMode === 'chat' && (
            <Card className="p-10 text-center shadow-sm border-slate-200">
              <div className="space-y-6">
                <MessageCircle className="w-16 h-16 text-slate-600 mx-auto" />
                <h3 className="text-3xl font-light text-slate-900">Chat Interview</h3>
                <p className="text-slate-600 font-light max-w-md mx-auto leading-relaxed">
                  Interactive chat-based interview practice is coming soon. This will provide instant feedback and detailed analysis.
                </p>
                <Button variant="outline" className="mt-6 border-slate-300 text-slate-700 hover:bg-slate-50 font-light">
                  Get Notified When Available
                </Button>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default InterviewPractice;
