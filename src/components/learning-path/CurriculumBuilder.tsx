
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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

  return (
    <Card className="max-w-2xl mx-auto p-6 space-y-6 mt-4">
      <div>
        <div className="text-lg font-bold mb-2">AI Agent-Guided Curriculum Suggestion</div>
        <p className="mb-4 text-muted-foreground">
          Based on your inputs, the AI agent will generate a custom learning path. Ready to begin?
        </p>
        <Button className="mb-4 bg-openai-green" onClick={() => setShowLessons(true)}>
          Generate My Curriculum
        </Button>
      </div>
      <AvatarSelector selected={avatar} onSelect={setAvatar} />
      {showLessons && (
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <img
              src={`https://cdn.anam.ai/avatar-${avatar.toLowerCase()}.png`}
              alt={avatar}
              className="w-8 h-8 rounded-full"
              style={{ background: "#eee" }}
            />
            <span>
              <b>{avatar}</b> will guide you through your daily learning plan!
            </span>
          </div>
          <div className="space-y-6">
            {sampleDays.map((day) => (
              <div key={day.day} className="border border-white/10 rounded-lg p-4 bg-white/5">
                <div className="font-semibold mb-1">
                  Day {day.day}: {day.title}
                </div>
                <ul className="list-disc ml-6 text-sm text-muted-foreground">
                  {day.content.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
