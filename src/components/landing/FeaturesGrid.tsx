
import React from 'react';
import { Card } from "@/components/ui/card";
import { Target, TrendingUp, Video, BookOpen, Briefcase, FileText } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Personalized Learning Paths",
    description: "AI creates custom curricula based on your goals, current skills, and industry trends.",
    color: "rose"
  },
  {
    icon: Video,
    title: "AI Interview Practice",
    description: "Practice with AI interviewers that adapt to your industry and provide real-time feedback.",
    color: "purple"
  },
  {
    icon: TrendingUp,
    title: "Skill Assessment",
    description: "Comprehensive evaluations to identify strengths and areas for improvement.",
    color: "sky"
  },
  {
    icon: Briefcase,
    title: "Smart Job Matching",
    description: "AI-powered job recommendations based on your skills, goals, and market demand.",
    color: "amber"
  },
  {
    icon: BookOpen,
    title: "Curated Resources",
    description: "Access courses, papers, and guides from top platforms, all personalized for you.",
    color: "emerald"
  },
  {
    icon: FileText,
    title: "Resume & Cover Letters",
    description: "AI-enhanced resume and cover letter optimization tailored to specific roles and industries.",
    color: "orange"
  }
];

const FeaturesGrid: React.FC = () => {
  return (
    <section id="features" className="px-6 py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-gray-500 text-xl font-light max-w-2xl mx-auto">
            Comprehensive AI-powered tools designed to accelerate your career growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`text-${feature.color}-600`} size={24} />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
