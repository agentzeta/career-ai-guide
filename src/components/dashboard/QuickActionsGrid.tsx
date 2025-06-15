import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Award,
  Target,
  Video,
  FileText,
  Briefcase,
  ArrowRight
} from 'lucide-react';

export function QuickActionsGrid() {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Assess Your Skills",
      description: "Evaluate your current skills and get personalized insights",
      buttonText: "Get Started",
      icon: Award,
      href: "/skills",
      gradient: "bg-purple-50",
      iconColor: "text-purple-400",
      buttonColor: "bg-purple-200 hover:bg-purple-300 text-purple-700"
    },
    {
      title: "Create Learning Path", 
      description: "Create a personalized learning journey",
      buttonText: "Start Learning",
      icon: Target,
      href: "/learning-path",
      gradient: "bg-pink-50",
      iconColor: "text-pink-400",
      buttonColor: "bg-pink-200 hover:bg-pink-300 text-pink-700"
    },
    {
      title: "Interview Practice",
      description: "Practice with AI-powered interview simulations", 
      buttonText: "Practice Now",
      icon: Video,
      href: "/interview-practice",
      gradient: "bg-yellow-50",
      iconColor: "text-yellow-500",
      buttonColor: "bg-yellow-200 hover:bg-yellow-300 text-yellow-700"
    },
    {
      title: "Build Resume",
      description: "Create ATS-optimized resumes with AI assistance",
      buttonText: "Build Resume",
      icon: FileText,
      href: "/resume",
      gradient: "bg-cyan-50",
      iconColor: "text-cyan-400",
      buttonColor: "bg-cyan-200 hover:bg-cyan-300 text-cyan-700"
    },
    {
      title: "Browse Jobs & Apply",
      description: "Discover and apply to personalized job opportunities",
      buttonText: "Browse Jobs",
      icon: Briefcase,
      href: "/jobs",
      gradient: "bg-teal-50",
      iconColor: "text-teal-400",
      buttonColor: "bg-teal-200 hover:bg-teal-300 text-teal-700"
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card key={index} className="p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer hover:border-gray-200 flex flex-col min-h-[320px] max-w-[280px] mx-auto w-full">
              <div className="text-center flex flex-col h-full">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-xl ${action.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${action.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 leading-tight">{action.title}</h3>
                <div className="flex-1 flex items-center justify-center px-2">
                  <p className="text-gray-500 text-sm leading-relaxed text-center min-h-[3rem] flex items-center">{action.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <Button 
                    onClick={() => navigate(action.href)}
                    className={`w-full ${action.buttonColor} transition-colors text-sm h-10`}
                  >
                    {action.buttonText}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
