
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle } from "lucide-react";
import AvatarSelector from "./AvatarSelector";

const sampleDays = [
  {
    day: 1,
    title: "Introduction to Full-Stack Development",
    content: [
      "Read: Overview of frontend & backend technologies",
      "Watch: What is Full-Stack? (Video)",
      "Hands-on: Set up your local dev environment",
    ],
  },
  {
    day: 2,
    title: "HTML, CSS & JavaScript Basics",
    content: [
      "Complete: HTML Fundamentals (Course)",
      "Project: Build a personal webpage",
      "Quiz: HTML & CSS quick check",
    ],
  },
  {
    day: 3,
    title: "JavaScript Practice",
    content: [
      "Read: JavaScript syntax, variables, functions",
      "Code: Practice exercises (Loops, Arrays)",
      "Project: Simple interactive page",
    ],
  },
];

export default function CurriculumBuilder() {
  const [avatar, setAvatar] = useState("Aria");
  const [showLessons, setShowLessons] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCurriculum = async () => {
    setIsGenerating(true);
    // Simulate AI generation time
    setTimeout(() => {
      setIsGenerating(false);
      setShowLessons(true);
    }, 2000);
  };

  return (
    <Card className="max-w-3xl mx-auto p-8 border border-gray-200 shadow-sm">
      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-6 h-6 text-gray-600" />
        </div>
        <h2 className="text-2xl font-light text-gray-900 mb-3">AI-Powered Curriculum</h2>
        <p className="text-gray-600 font-light leading-relaxed">
          Our advanced AI agents will analyze your assessment results and create a personalized learning path with daily lessons, projects, and milestones.
        </p>
      </div>

      <AvatarSelector selected={avatar} onSelect={setAvatar} />

      <div className="text-center mt-8">
        <Button 
          className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
          onClick={generateCurriculum}
          disabled={isGenerating}
        >
          {isGenerating ? "Generating Your Path..." : "Generate My Curriculum"}
        </Button>
      </div>

      {showLessons && (
        <div className="mt-12 space-y-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img
                src={`https://cdn.anam.ai/avatar-${avatar.toLowerCase()}.png`}
                alt={avatar}
                className="w-10 h-10 rounded-full"
                style={{ background: "#eee" }}
              />
              <div className="text-left">
                <p className="font-medium text-gray-900">{avatar} is your AI learning guide</p>
                <p className="text-sm text-gray-600 font-light">Personalized daily learning plan ready!</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {sampleDays.map((day) => (
              <Card key={day.day} className="p-6 border border-gray-200 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-1">
                    {day.day}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-3">
                      Day {day.day}: {day.title}
                    </h3>
                    <ul className="space-y-2">
                      {day.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="font-light">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center pt-6">
            <Button 
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
              onClick={() => window.location.href = '/dashboard'}
            >
              Start My Learning Journey
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
