
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import VideoInterviewDemo from "@/components/interview/VideoInterviewDemo";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, MessageSquare, Target, Award, Clock, TrendingUp, Briefcase } from "lucide-react";

const InterviewPractice = () => {
  const [selectedMode, setSelectedMode] = useState<"ai-chat" | "video" | null>(null);

  const practiceOptions = [
    {
      id: "ai-chat",
      title: "AI Chat Interview",
      description: "Practice with our AI interviewer through text-based conversations",
      icon: MessageSquare,
      features: ["Real-time feedback", "Customizable difficulty", "Industry-specific questions"],
      color: "bg-blue-50 border-blue-200 hover:bg-blue-100"
    },
    {
      id: "video",
      title: "Video Interview",
      description: "Simulate real interview conditions with video recording and analysis",
      icon: Video,
      features: ["Body language analysis", "Speech pattern feedback", "Confidence scoring"],
      color: "bg-purple-50 border-purple-200 hover:bg-purple-100"
    }
  ];

  const stats = [
    { label: "Practice Sessions", value: "0", icon: Target },
    { label: "Average Score", value: "N/A", icon: Award },
    { label: "Time Practiced", value: "0 min", icon: Clock },
    { label: "Improvement", value: "N/A", icon: TrendingUp }
  ];

  if (selectedMode === "video") {
    return <VideoInterviewDemo onBack={() => setSelectedMode(null)} />;
  }

  if (selectedMode === "ai-chat") {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <main className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8">
              <Button 
                variant="ghost" 
                onClick={() => setSelectedMode(null)}
                className="mb-4"
              >
                ← Back to Interview Options
              </Button>
              <h1 className="text-3xl font-light text-gray-900 mb-2">AI Chat Interview</h1>
              <p className="text-gray-600">Practice your interview skills with our AI interviewer</p>
            </div>
            
            <Card className="p-6">
              <div className="text-center py-12">
                <MessageSquare className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">AI Chat Interview Coming Soon</h3>
                <p className="text-gray-600 mb-6">
                  We're building an advanced AI interviewer that will help you practice with realistic scenarios.
                </p>
                <Button disabled className="bg-gray-400">
                  Start Chat Interview
                </Button>
              </div>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Interview Practice</h1>
            <p className="text-lg text-gray-600 font-light">
              Build confidence with AI-powered interview simulations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center">
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-light text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {practiceOptions.map((option) => (
              <Card key={option.id} className={`p-6 cursor-pointer transition-all ${option.color}`} onClick={() => setSelectedMode(option.id as any)}>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-lg shadow-sm">
                    <option.icon className="w-6 h-6 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-medium text-gray-900 mb-2">{option.title}</h3>
                    <p className="text-gray-600 mb-4">{option.description}</p>
                    <div className="space-y-2">
                      {option.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="mr-2">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button className="mt-4 w-full bg-gray-900 hover:bg-gray-800">
                      Start Practice
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Video Demo Section */}
          <div className="mb-12">
            <Card className="border-0 shadow-sm bg-white p-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-light text-gray-900 mb-2">See Our AI Interview in Action</h3>
                <p className="text-gray-600">
                  Watch a preview of how our AI-powered video interview works
                </p>
              </div>
              <VideoInterviewDemo />
            </Card>
          </div>

          {/* Call to Action Section */}
          <div className="mb-12">
            <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <div className="text-center">
                <Target className="w-12 h-12 mx-auto mb-4 text-white" />
                <h3 className="text-2xl font-light mb-4">Ready to Excel in Interviews?</h3>
                <p className="text-blue-100 mb-6 max-w-lg mx-auto">
                  Master your interview skills with AI-powered practice sessions and personalized feedback to land your dream job.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/skills'}
                  >
                    Take Skills Assessment
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/learning-path'}
                  >
                    Create Learning Path
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Second Call to Action Section */}
          <div className="mb-12">
            <Card className="p-8 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0">
              <div className="text-center">
                <Briefcase className="w-12 h-12 mx-auto mb-4 text-white" />
                <h3 className="text-2xl font-light mb-4">Ready to Apply to Roles?</h3>
                <p className="text-green-100 mb-6 max-w-lg mx-auto">
                  Build your professional resume and start applying to your dream positions with confidence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-green-600 hover:bg-green-50 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/resume-builder'}
                  >
                    Build Resume
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/jobs'}
                  >
                    Browse Jobs
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="text-center">
              <h3 className="text-lg font-medium text-blue-900 mb-2">Pro Tip</h3>
              <p className="text-blue-700">
                Regular practice is key to interview success. Aim for at least 2-3 practice sessions per week 
                to build confidence and improve your responses.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default InterviewPractice;
