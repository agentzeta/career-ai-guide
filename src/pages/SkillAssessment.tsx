
import React, { useState } from 'react';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import PageTagline from '@/components/common/PageTagline';
import SkillsAssessmentHeader from '@/components/skills/SkillsAssessmentHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Target, Brain, TrendingUp, Award } from 'lucide-react';

const SkillAssessment = () => {
  const [showAssessment, setShowAssessment] = useState(false);

  const handleAssessmentComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
    // Handle assessment completion
  };

  const handleStartAssessment = () => {
    setShowAssessment(true);
  };

  if (showAssessment) {
    return (
      <div className="space-y-6">
        <PageTagline />
        <SkillsAssessmentHeader />
        <AssessmentInterface 
          mode="questionnaire"
          assessmentCriteria={['Technical Skills', 'Communication', 'Leadership', 'Problem Solving']}
          onComplete={handleAssessmentComplete}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageTagline />
      <SkillsAssessmentHeader />
      
      {/* Start Assessment Section */}
      <div className="text-center">
        <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <Play className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Ready to Begin?</h2>
              <p className="text-gray-600 mb-6">
                Our comprehensive assessment will evaluate your skills across multiple dimensions and provide personalized insights for your career growth.
              </p>
            </div>
            <Button 
              onClick={handleStartAssessment}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Your Assessment
            </Button>
          </div>
        </Card>
      </div>

      {/* Assessment Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Technical Skills</h3>
            <p className="text-sm text-gray-600">Programming, tools, and technical competencies</p>
            <Badge variant="outline">15 questions</Badge>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
              <Brain className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Problem Solving</h3>
            <p className="text-sm text-gray-600">Analytical thinking and solution design</p>
            <Badge variant="outline">12 questions</Badge>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Leadership</h3>
            <p className="text-sm text-gray-600">Team management and influence</p>
            <Badge variant="outline">10 questions</Badge>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Communication</h3>
            <p className="text-sm text-gray-600">Written and verbal communication skills</p>
            <Badge variant="outline">8 questions</Badge>
          </div>
        </Card>
      </div>

      {/* What You'll Get Section */}
      <Card className="p-8 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What You'll Receive</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our AI-powered assessment provides comprehensive insights to accelerate your career growth
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-medium text-gray-900">Skill Gap Analysis</h3>
            <p className="text-sm text-gray-600">Identify areas for improvement and growth opportunities</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-medium text-gray-900">Personalized Roadmap</h3>
            <p className="text-sm text-gray-600">Custom learning path tailored to your goals</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-medium text-gray-900">Career Insights</h3>
            <p className="text-sm text-gray-600">AI-powered recommendations for your next steps</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SkillAssessment;
