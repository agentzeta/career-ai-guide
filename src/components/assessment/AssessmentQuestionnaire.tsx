import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const questions = [
  {
    id: "experience",
    question: "How many years of professional experience do you have?",
    type: "radio",
    options: ["0-2 years", "3-5 years", "6-10 years", "10+ years"],
  },
  {
    id: "role_type",
    question: "Which best describes your current or desired role?",
    type: "radio",
    options: ["Individual Contributor", "Team Lead", "Manager", "Senior Leadership", "C-Level Executive"],
  },
  {
    id: "skills_confidence",
    question: "Rate your confidence in your technical skills:",
    type: "radio",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
  },
  {
    id: "leadership_experience",
    question: "Describe your leadership or mentoring experience:",
    type: "textarea",
    placeholder: "Share any experience leading teams, mentoring colleagues, or driving initiatives..."
  },
  {
    id: "career_goals",
    question: "What are your primary career goals for the next 2-3 years?",
    type: "textarea",
    placeholder: "Describe where you see your career heading and what you hope to achieve..."
  }
];

interface AssessmentQuestionnaireProps {
  onComplete?: (responses: any) => void;
}

export default function AssessmentQuestionnaire({ onComplete }: AssessmentQuestionnaireProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  const currentQuestion = questions[step];
  const isCompleted = step >= questions.length;

  function handleAnswer(value: string) {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  }

  function handleNext() {
    if (step < questions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      // Complete assessment and navigate to goal selection
      if (onComplete) {
        onComplete({
          mode: 'questionnaire',
          answers,
          totalQuestions: questions.length
        });
      }
      // Navigate to goal selection instead of staying on completed state
      navigate('/goal-selection');
    }
  }

  function handleBack() {
    setStep(prev => Math.max(prev - 1, 0));
  }

  if (isCompleted) {
    return (
      <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">Assessment Complete!</h3>
          <p className="text-gray-600 font-light mb-4">
            Thank you for completing the questionnaire. We're analyzing your responses to provide personalized insights.
          </p>
          <Button 
            onClick={() => navigate('/goal-selection')}
            className="bg-black text-white hover:bg-gray-800"
          >
            Continue to Goal Selection
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-600 font-light">
            Question {step + 1} of {questions.length}
          </span>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-black h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {currentQuestion.question}
        </h3>

        {currentQuestion.type === "radio" && (
          <RadioGroup
            value={answers[currentQuestion.id] || ""}
            onValueChange={handleAnswer}
            className="space-y-3"
          >
            {currentQuestion.options?.map((option) => (
              <div key={option} className="flex items-center space-x-3">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option} className="font-light cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )}

        {currentQuestion.type === "textarea" && (
          <Textarea
            value={answers[currentQuestion.id] || ""}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder={currentQuestion.placeholder}
            className="min-h-24 font-light"
          />
        )}
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 0}
          className="border-gray-300"
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!answers[currentQuestion.id]}
          className="bg-black text-white hover:bg-gray-800"
        >
          {step === questions.length - 1 ? "Complete Assessment" : "Next"}
        </Button>
      </div>
    </Card>
  );
}
