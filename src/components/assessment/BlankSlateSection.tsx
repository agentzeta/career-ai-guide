
import React from 'react';
import Navigation from '@/components/Navigation';
import AssessmentSetup from "@/components/assessment/AssessmentSetup";
import { Brain, Code, Users, MessageSquare } from 'lucide-react';

interface BlankSlateSectionProps {
  onSetupComplete: (criteria: string[]) => void;
}

const BlankSlateSection: React.FC<BlankSlateSectionProps> = ({ onSetupComplete }) => {
  return (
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

          {/* Skill Categories Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="text-center p-6 border border-gray-200 rounded-lg bg-blue-50">
              <Code className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Technical Skills</h3>
              <p className="text-sm text-gray-600 font-light">Programming, frameworks, tools, system design</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg bg-green-50">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Leadership</h3>
              <p className="text-sm text-gray-600 font-light">Team management, mentoring, strategic thinking</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg bg-purple-50">
              <MessageSquare className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Communication</h3>
              <p className="text-sm text-gray-600 font-light">Presentation, writing, stakeholder management</p>
            </div>
          </div>
          
          <AssessmentSetup onSetupComplete={onSetupComplete} />
        </div>
      </main>
    </div>
  );
};

export default BlankSlateSection;
