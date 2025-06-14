
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuestionGeneration, Question } from "@/services/questionGeneration";
import AssessmentProgress from "./AssessmentProgress";
import QuestionRenderer from "./QuestionRenderer";
import AssessmentCompletion from "./AssessmentCompletion";
import AssessmentLoading from "./AssessmentLoading";

interface AssessmentQuestionnaireProps {
  onComplete?: (responses: any) => void;
  assessmentCriteria?: string[];
}

export default function AssessmentQuestionnaire({ onComplete, assessmentCriteria = [] }: AssessmentQuestionnaireProps) {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: any }>({});
  const [isGenerating, setIsGenerating] = useState(true);
  const { generateDetailedQuestions } = useQuestionGeneration();

  useEffect(() => {
    const loadQuestions = async () => {
      setIsGenerating(true);
      try {
        const generatedQuestions = await generateDetailedQuestions(assessmentCriteria);
        setQuestions(generatedQuestions);
      } catch (error) {
        console.error('Error loading questions:', error);
      } finally {
        setIsGenerating(false);
      }
    };

    loadQuestions();
  }, [assessmentCriteria]);

  const currentQuestion = questions[step];
  const isCompleted = step >= questions.length;

  function handleAnswer(value: any) {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  }

  function handleNext() {
    if (step < questions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      if (onComplete) {
        onComplete({
          mode: 'questionnaire',
          answers,
          totalQuestions: questions.length,
          categories: [...new Set(questions.map(q => q.category))]
        });
      }
      navigate('/goal-selection');
    }
  }

  function handleBack() {
    setStep(prev => Math.max(prev - 1, 0));
  }

  if (isGenerating) {
    return <AssessmentLoading />;
  }

  if (isCompleted) {
    return <AssessmentCompletion />;
  }

  if (!currentQuestion) {
    return <AssessmentLoading message="Loading questions..." />;
  }

  const isAnswered = currentQuestion.type === 'certifications' 
    ? answers[currentQuestion.id] && answers[currentQuestion.id].length > 0
    : answers[currentQuestion.id];

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="mb-6">
        <AssessmentProgress 
          currentStep={step}
          totalSteps={questions.length}
          currentCategory={currentQuestion.category}
        />
        
        <QuestionRenderer
          question={currentQuestion}
          answer={answers[currentQuestion.id]}
          onAnswerChange={handleAnswer}
        />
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
          disabled={!isAnswered}
          className="bg-black text-white hover:bg-gray-800"
        >
          {step === questions.length - 1 ? "Complete Assessment" : "Next"}
        </Button>
      </div>
    </Card>
  );
}
