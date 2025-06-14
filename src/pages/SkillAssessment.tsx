import React, { useState } from "react";
import Navigation from '@/components/Navigation';
import AssessmentModeSelector from "@/components/assessment/AssessmentModeSelector";
import AssessmentChat from "@/components/assessment/AssessmentChat";
import AssessmentVideoInterview from "@/components/assessment/AssessmentVideoInterview";
import AssessmentQuestionnaire from "@/components/assessment/AssessmentQuestionnaire";
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  TrendingUp, 
  Clock, 
  Award,
  Code,
  Users,
  MessageSquare,
  BarChart3,
  Brain
} from 'lucide-react';

const SkillAssessment = () => {
  const [mode, setMode] = useState<"chat" | "video" | "questionnaire">("chat");
  const [hasAssessmentData, setHasAssessmentData] = useState(false); // This will be determined by actual user data

  const BlankSlate = () => (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Skill Assessment</h1>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Take our comprehensive AI-powered assessment to evaluate your current skills and identify areas for growth.
            </p>
          </div>
          
          <Card className="p-8 border border-gray-200 shadow-sm mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Your Assessment Method</h3>
            <AssessmentModeSelector mode={mode} setMode={setMode} />
            
            <div className="mt-8">
              <Button 
                size="lg"
                className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
                onClick={() => setHasAssessmentData(true)}
              >
                Start Assessment
              </Button>
              <p className="text-sm text-gray-500 mt-3">
                15-30 minutes • Personalized analysis • Career recommendations
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 border border-gray-200 rounded-lg">
              <Code className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900 mb-1">Technical Skills</p>
              <p className="text-gray-600 font-light">Programming, frameworks, tools</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <Users className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900 mb-1">Leadership</p>
              <p className="text-gray-600 font-light">Team management, mentoring</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <MessageSquare className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900 mb-1">Communication</p>
              <p className="text-gray-600 font-light">Presentation, writing</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  if (!hasAssessmentData) {
    return <BlankSlate />;
  }

  const skillCategories = [
    {
      id: 1,
      name: "Technical Skills",
      icon: Code,
      description: "Programming languages, frameworks, and tools",
      skills: [
        { name: "JavaScript", current: 85, target: 95, demand: "High" },
        { name: "React", current: 78, target: 90, demand: "High" },
        { name: "Node.js", current: 65, target: 85, demand: "Medium" },
        { name: "TypeScript", current: 70, target: 88, demand: "High" }
      ],
      color: "text-green-600"
    },
    {
      id: 2,
      name: "Leadership",
      icon: Users,
      description: "Team management and leadership capabilities",
      skills: [
        { name: "Team Management", current: 60, target: 80, demand: "High" },
        { name: "Project Planning", current: 75, target: 85, demand: "Medium" },
        { name: "Mentoring", current: 45, target: 70, demand: "Medium" }
      ],
      color: "text-blue-600"
    },
    {
      id: 3,
      name: "Communication",
      icon: MessageSquare,
      description: "Written and verbal communication skills",
      skills: [
        { name: "Public Speaking", current: 55, target: 75, demand: "High" },
        { name: "Technical Writing", current: 70, target: 85, demand: "Medium" },
        { name: "Presentation", current: 65, target: 80, demand: "High" }
      ],
      color: "text-purple-600"
    },
    {
      id: 4,
      name: "Analytics",
      icon: BarChart3,
      description: "Data analysis and problem-solving skills",
      skills: [
        { name: "Data Analysis", current: 40, target: 70, demand: "High" },
        { name: "Problem Solving", current: 80, target: 90, demand: "High" }
      ],
      color: "text-orange-600"
    }
  ];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-green-50 text-green-700 border-green-200';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Your Skill Assessment Results</h1>
            <p className="text-lg text-gray-600 font-light">
              AI-powered analysis of your current skills and personalized improvement recommendations
            </p>
          </div>

          {/* Conditional rendering */}
          {mode === "chat" && <AssessmentChat />}
          {mode === "video" && <AssessmentVideoInterview />}
          {mode === "questionnaire" && <AssessmentQuestionnaire />}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-light">Skills Assessed</p>
                  <p className="text-2xl font-light text-green-600">12/18</p>
                </div>
                <Target className="text-green-600" size={24} />
              </div>
            </Card>

            <Card className="p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-light">Average Score</p>
                  <p className="text-2xl font-light text-blue-600">73%</p>
                </div>
                <Award className="text-blue-600" size={24} />
              </div>
            </Card>

            <Card className="p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-light">High Demand</p>
                  <p className="text-2xl font-light text-purple-600">8</p>
                </div>
                <TrendingUp className="text-purple-600" size={24} />
              </div>
            </Card>

            <Card className="p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-light">Time to Goals</p>
                  <p className="text-2xl font-light text-orange-600">4m</p>
                </div>
                <Clock className="text-orange-600" size={24} />
              </div>
            </Card>
          </div>

          {/* Skill Categories */}
          <div className="space-y-8">
            {skillCategories.map((category) => (
              <Card key={category.id} className="p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <category.icon className={category.color} size={24} />
                  <div>
                    <h3 className="text-xl font-medium text-gray-900">{category.name}</h3>
                    <p className="text-gray-600 font-light">{category.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium text-gray-900">{skill.name}</h4>
                          <Badge className={`border ${getDemandColor(skill.demand)}`}>
                            {skill.demand} Demand
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600 font-light">
                            {skill.current}% / {skill.target}%
                          </span>
                          <Button size="sm" variant="outline" className="border-gray-300 hover:bg-gray-50">
                            Assess
                          </Button>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <Progress value={skill.current} className="h-2" />
                        <div 
                          className="absolute top-0 h-2 w-1 bg-blue-600 rounded-full"
                          style={{ left: `${skill.target}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-500 font-light">
                        <span>Current: {skill.current}%</span>
                        <span>Target: {skill.target}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    Take Full {category.name} Assessment
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SkillAssessment;
