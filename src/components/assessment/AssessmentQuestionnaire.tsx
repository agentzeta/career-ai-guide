
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const questions = [
  {
    id: "industry",
    question: "Which industries are you interested in?",
    options: [
      "Technology", "Healthcare", "Finance", "Design", "Education", "Other",
    ],
  },
  {
    id: "role",
    question: "Which type of roles most appeal to you?",
    options: [
      "Leadership", "Individual Contributor", "Creative", "Technical", "Business Development", "Other",
    ],
  },
  {
    id: "skills",
    question: "What are your top skills?",
    options: [
      "Graphic Design", "Software Engineering", "Marketing", "Project Management", "Data Science", "Other",
    ],
  },
];

const diagnosticsTemplate = (answers: any) => {
  return (
    <div>
      <p className="mb-1">
        <b>Diagnostics:</b>
      </p>
      <ul className="mb-2 ml-4 list-disc text-sm text-muted-foreground">
        <li>
          <b>Preferred Industries:</b> {answers["industry"] ? answers["industry"].join(", ") : "--"}
        </li>
        <li>
          <b>Affinity:</b>{" "}
          {answers["role"] ? (
            answers["role"].includes("Leadership") ? "Leadership roles" : answers["role"].join(", ")
          ) : "--"}
        </li>
        <li>
          <b>Skills:</b> {answers["skills"] ? answers["skills"].join(", ") : "--"}
        </li>
      </ul>
      <div className="text-green-700 font-medium">
        Thank you! Your results help us personalize your career journey.
      </div>
    </div>
  );
};

export default function AssessmentQuestionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string[] }>({});

  const q = questions[step];
  const completed = step >= questions.length;

  function handleOption(opt: string) {
    const key = questions[step].id;
    const prev = answers[key] || [];
    setAnswers({ ...answers, [key]: prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt] });
  }

  function handleNext() {
    setStep((s) => Math.min(s + 1, questions.length));
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  return (
    <Card className="max-w-lg mx-auto p-4">
      {completed ? (
        diagnosticsTemplate(answers)
      ) : (
        <>
          <div className="mb-4">
            <span className="text-sm text-muted-foreground">Question {step + 1} of {questions.length}</span>
            <div className="font-semibold text-lg mb-2">{q.question}</div>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt) => (
                <Button
                  key={opt}
                  type="button"
                  size="sm"
                  variant={answers[q.id]?.includes(opt) ? "secondary" : "outline"}
                  className={answers[q.id]?.includes(opt) ? "bg-openai-green/20 text-openai-green" : ""}
                  onClick={() => handleOption(opt)}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex justify-between mt-4">
            <Button
              type="button"
              variant="ghost"
              disabled={step === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              disabled={!answers[q.id]?.length}
            >
              {step === questions.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
