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
  BarChart3
} from 'lucide-react';

const SkillAssessment = () => {
  const [mode, setMode] = useState<"chat" | "video" | "questionnaire">("chat");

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
      color: "text-openai-green"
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
      color: "text-openai-purple"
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
      color: "text-blue-400"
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
      color: "text-emerald-400"
    }
  ];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High':
        return 'bg-red-500/20 text-red-400';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-green-500/20 text-green-400';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Skill Assessment</h1>
            <p className="text-muted-foreground">
              Evaluate your current skills and identify areas for improvement
            </p>
          </div>

          {/* New assessment mode selector */}
          <AssessmentModeSelector mode={mode} setMode={setMode} />

          {/* Conditional rendering */}
          {mode === "chat" && <AssessmentChat />}
          {mode === "video" && <AssessmentVideoInterview />}
          {mode === "questionnaire" && <AssessmentQuestionnaire />}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Skills Assessed</p>
                  <p className="text-2xl font-bold text-openai-green">12/18</p>
                </div>
                <Target className="text-openai-green" size={24} />
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                  <p className="text-2xl font-bold text-openai-purple">73%</p>
                </div>
                <Award className="text-openai-purple" size={24} />
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Demand</p>
                  <p className="text-2xl font-bold text-blue-400">8</p>
                </div>
                <TrendingUp className="text-blue-400" size={24} />
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Time to Goals</p>
                  <p className="text-2xl font-bold text-emerald-400">4m</p>
                </div>
                <Clock className="text-emerald-400" size={24} />
              </div>
            </Card>
          </div>

          {/* Skill Categories */}
          <div className="space-y-8">
            {skillCategories.map((category) => (
              <Card key={category.id} className="glass-card p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <category.icon className={category.color} size={24} />
                  <div>
                    <h3 className="text-xl font-semibold">{category.name}</h3>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium">{skill.name}</h4>
                          <Badge className={getDemandColor(skill.demand)}>
                            {skill.demand} Demand
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-muted-foreground">
                            {skill.current}% / {skill.target}%
                          </span>
                          <Button size="sm" variant="outline">
                            Assess
                          </Button>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <Progress value={skill.current} className="h-2" />
                        <div 
                          className="absolute top-0 h-2 w-1 bg-openai-purple rounded-full"
                          style={{ left: `${skill.target}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Current: {skill.current}%</span>
                        <span>Target: {skill.target}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <Button className="w-full bg-openai-green/20 text-openai-green hover:bg-openai-green/30">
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
