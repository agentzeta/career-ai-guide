
import React, { useState } from 'react';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import PageTagline from '@/components/common/PageTagline';
import SkillsAssessmentHeader from '@/components/skills/SkillsAssessmentHeader';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import SubNavigation from '@/components/common/SubNavigation';
import CallToAction from '@/components/common/CallToAction';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Play, Target, Brain, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type AssessmentStep = 'overview' | 'goals' | 'skills' | 'assessment';

const SkillAssessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<AssessmentStep>('overview');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const [showAssessment, setShowAssessment] = useState(false);

  const handleAssessmentComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
    // Handle assessment completion
  };

  const handleStartAssessment = () => {
    setShowAssessment(true);
    setCurrentStep('assessment');
  };

  const subNavItems = [
    { id: 'overview', label: 'Overview', completed: false },
    { id: 'goals', label: 'Career Goals', completed: selectedGoals.length > 0 },
    { id: 'skills', label: 'Skills to Assess', completed: selectedSkills.length > 0 },
    { id: 'assessment', label: 'AI Assessment', completed: false }
  ];

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Skills Assessment', current: true }
  ];

  const goalsOptions = [
    'Career Change', 'Skill Enhancement', 'Promotion Readiness', 
    'Industry Transition', 'Leadership Development', 'Technical Growth'
  ];

  const skillsOptions = [
    'Technical Skills', 'Communication', 'Leadership', 'Problem Solving',
    'Project Management', 'Data Analysis', 'Digital Marketing', 'Sales'
  ];

  // AI-generated skills based on selected goals (mock implementation)
  const getAIGeneratedSkills = () => {
    if (selectedGoals.includes('Technical Growth')) {
      return ['Programming', 'System Design', 'Database Management', 'Cloud Computing'];
    }
    if (selectedGoals.includes('Leadership Development')) {
      return ['Team Management', 'Strategic Planning', 'Communication', 'Conflict Resolution'];
    }
    return ['Critical Thinking', 'Adaptability', 'Time Management', 'Collaboration'];
  };

  const handleAddCustomGoal = () => {
    if (customGoal.trim() && !selectedGoals.includes(customGoal.trim())) {
      setSelectedGoals([...selectedGoals, customGoal.trim()]);
      setCustomGoal('');
    }
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  if (showAssessment && currentStep === 'assessment') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <SkillsAssessmentHeader />
        <BreadcrumbNav 
          items={breadcrumbItems} 
          onStepBack={() => {
            setShowAssessment(false);
            setCurrentStep('skills');
          }}
        />
        <AssessmentInterface 
          mode="questionnaire"
          assessmentCriteria={selectedSkills.length > 0 ? selectedSkills : ['Technical Skills', 'Communication', 'Leadership', 'Problem Solving']}
          onComplete={handleAssessmentComplete}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageTagline />
      <SkillsAssessmentHeader />
      
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <SubNavigation 
        items={subNavItems}
        activeItem={currentStep}
        onItemSelect={(itemId) => setCurrentStep(itemId as AssessmentStep)}
      />

      {currentStep === 'overview' && (
        <>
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
                  onClick={() => setCurrentStep('goals')}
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
        </>
      )}

      {currentStep === 'goals' && (
        <Card className="max-w-4xl mx-auto p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Choose Your Career Goals</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {goalsOptions.map((goal) => (
              <Card 
                key={goal}
                className={`p-4 cursor-pointer transition-all border-2 ${
                  selectedGoals.includes(goal) 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => {
                  setSelectedGoals(prev => 
                    prev.includes(goal) 
                      ? prev.filter(g => g !== goal)
                      : [...prev, goal]
                  );
                }}
              >
                <div className="text-center">
                  <h3 className="font-medium text-gray-900">{goal}</h3>
                </div>
              </Card>
            ))}
            
            {/* Something Else Option */}
            <Card className="p-4 border-2 border-dashed border-gray-300">
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900 text-center">Something Else</h3>
                <Input
                  placeholder="Enter custom goal..."
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                />
                <Button 
                  size="sm" 
                  onClick={handleAddCustomGoal}
                  disabled={!customGoal.trim()}
                  className="w-full"
                >
                  Add Goal
                </Button>
              </div>
            </Card>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('overview')}>
              Back to Overview
            </Button>
            <Button 
              onClick={() => setCurrentStep('skills')}
              disabled={selectedGoals.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Continue to Skills Selection
            </Button>
          </div>
        </Card>
      )}

      {currentStep === 'skills' && (
        <Card className="max-w-4xl mx-auto p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Select Skills to Assess</h2>
          
          {/* AI Generated Skills Section */}
          {selectedGoals.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">AI Recommended Skills</h3>
              <p className="text-sm text-gray-600 mb-4">Based on your career goals, we recommend assessing these skills:</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                {getAIGeneratedSkills().map((skill) => (
                  <Card key={skill} className="p-3 bg-blue-50 border-blue-200">
                    <div className="text-center">
                      <h4 className="font-medium text-blue-900 text-sm">{skill}</h4>
                      <p className="text-xs text-blue-600">AI Recommended</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {skillsOptions.map((skill) => (
              <Card 
                key={skill}
                className={`p-4 cursor-pointer transition-all border-2 ${
                  selectedSkills.includes(skill) 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => {
                  setSelectedSkills(prev => 
                    prev.includes(skill) 
                      ? prev.filter(s => s !== skill)
                      : [...prev, skill]
                  );
                }}
              >
                <div className="text-center">
                  <h3 className="font-medium text-gray-900">{skill}</h3>
                </div>
              </Card>
            ))}
            
            {/* Something Else Option */}
            <Card className="p-4 border-2 border-dashed border-gray-300">
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900 text-center">Something Else</h3>
                <Input
                  placeholder="Enter custom skill..."
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                />
                <Button 
                  size="sm" 
                  onClick={handleAddCustomSkill}
                  disabled={!customSkill.trim()}
                  className="w-full"
                >
                  Add Skill
                </Button>
              </div>
            </Card>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('goals')}>
              Back to Goals
            </Button>
            <Button 
              onClick={handleStartAssessment}
              disabled={selectedSkills.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Start AI Assessment
            </Button>
          </div>
        </Card>
      )}

      {/* Call to Action */}
      <CallToAction
        title="Ready to Create Your AI Learning Path?"
        description="Complete your skills assessment to unlock personalized learning recommendations and career guidance."
        primaryAction={{
          label: "Create AI Learning Path",
          onClick: () => navigate('/learning-path')
        }}
        secondaryAction={{
          label: "View Learning Resources",
          onClick: () => navigate('/learning-resources')
        }}
      />
    </div>
  );
};

export default SkillAssessment;
