import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAIOrchestrator } from "@/hooks/useAIOrchestrator";
import { Loader2 } from "lucide-react";
import CertificationsSection from "./CertificationsSection";

interface Question {
  id: string;
  question: string;
  type: "radio" | "textarea" | "scale" | "certifications";
  category: string;
  options?: string[];
  placeholder?: string;
  scaleMin?: number;
  scaleMax?: number;
  scaleLabels?: { min: string; max: string };
}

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
  const { analyzeSkills } = useAIOrchestrator();

  const generateDetailedQuestions = async () => {
    setIsGenerating(true);
    try {
      const criteriaText = assessmentCriteria.length > 0 
        ? assessmentCriteria.join(', ') 
        : 'Technical skills, Leadership, Communication, Problem-solving, Strategic thinking';

      // Add certifications question to the generated questions
      const generatedQuestions = await getGeneratedQuestions(criteriaText);
      
      // Insert certifications question at a strategic position
      const certificationsQuestion: Question = {
        id: "certifications",
        question: "What professional certifications or credentials do you currently hold?",
        type: "certifications",
        category: "Professional Credentials"
      };

      // Insert after the first few questions
      const questionsWithCerts = [
        ...generatedQuestions.slice(0, 3),
        certificationsQuestion,
        ...generatedQuestions.slice(3)
      ];

      setQuestions(questionsWithCerts);
    } catch (error) {
      console.error('Error generating questions:', error);
      setQuestions(getFallbackQuestions());
    } finally {
      setIsGenerating(false);
    }
  };

  const getGeneratedQuestions = async (criteriaText: string): Promise<Question[]> => {
    setIsGenerating(true);
    try {
      const prompt = `Generate a comprehensive, detailed assessment questionnaire for evaluating these skills and criteria: ${criteriaText}

Create 15-20 questions that thoroughly assess each area. Include:

1. Technical competency questions with specific scenarios
2. Behavioral questions that reveal working style and approach
3. Situational judgment questions with realistic workplace scenarios
4. Self-assessment questions with rating scales
5. Open-ended questions that allow detailed responses
6. Experience-based questions that probe depth of knowledge
7. Problem-solving scenarios with multiple approaches
8. Leadership and collaboration scenarios
9. Communication and presentation challenges
10. Strategic thinking and decision-making situations

For each question, specify:
- Question type: "radio" for multiple choice, "textarea" for detailed responses, "scale" for 1-10 ratings
- Category: which skill area it assesses
- For radio questions: provide 4-5 specific, realistic options
- For textarea questions: provide helpful placeholder text
- For scale questions: provide min/max labels (e.g., "Beginner" to "Expert")

Format as a JSON array with this structure:
[
  {
    "id": "unique_id",
    "question": "Detailed question text",
    "type": "radio|textarea|scale",
    "category": "skill category",
    "options": ["option1", "option2", "option3", "option4"] // for radio only
    "placeholder": "helpful guidance..." // for textarea only
    "scaleMin": 1, // for scale only
    "scaleMax": 10, // for scale only
    "scaleLabels": {"min": "Beginner", "max": "Expert"} // for scale only
  }
]

Make questions comprehensive, specific, and professionally relevant.`;

      const response = await analyzeSkills({ prompt }, 'Detailed Assessment Questions');
      
      if (response.analysis) {
        try {
          // Try to parse JSON from the response
          const jsonMatch = response.analysis.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            const generatedQuestions = JSON.parse(jsonMatch[0]);
            return generatedQuestions;
          } else {
            throw new Error('No JSON found in response');
          }
        } catch (parseError) {
          console.error('Error parsing generated questions:', parseError);
          return getFallbackQuestions();
        }
      } else {
        return getFallbackQuestions();
      }
    } catch (error) {
      console.error('Error generating questions:', error);
      return getFallbackQuestions();
    } finally {
      setIsGenerating(false);
    }
  };

  const getFallbackQuestions = (): Question[] => [
    {
      id: "experience_level",
      question: "How would you rate your overall professional experience level?",
      type: "scale",
      category: "Experience",
      scaleMin: 1,
      scaleMax: 10,
      scaleLabels: { min: "Entry Level", max: "Senior Expert" }
    },
    {
      id: "technical_challenge",
      question: "Describe the most complex technical problem you've solved. What was your approach and what did you learn?",
      type: "textarea",
      category: "Technical Skills",
      placeholder: "Detail the problem, your methodology, tools used, challenges faced, and the outcome..."
    },
    {
      id: "leadership_style",
      question: "When leading a team through a difficult project, what is your primary approach?",
      type: "radio",
      category: "Leadership",
      options: [
        "Hands-on guidance with detailed oversight and frequent check-ins",
        "Setting clear goals and deadlines while allowing autonomy in execution",
        "Collaborative decision-making with team consensus on major choices",
        "Delegating tasks based on individual strengths and providing support when needed",
        "Adapting my style based on team dynamics and project requirements"
      ]
    },
    {
      id: "communication_effectiveness",
      question: "Rate your ability to explain complex technical concepts to non-technical stakeholders",
      type: "scale",
      category: "Communication",
      scaleMin: 1,
      scaleMax: 10,
      scaleLabels: { min: "Very Difficult", max: "Very Easy" }
    },
    {
      id: "problem_solving_scenario",
      question: "You're facing a critical system outage with multiple potential causes and limited time. Walk through your problem-solving process.",
      type: "textarea",
      category: "Problem Solving",
      placeholder: "Describe your step-by-step approach, how you prioritize investigation, communicate with stakeholders, and ensure resolution..."
    },
    {
      id: "strategic_thinking",
      question: "How do you typically approach long-term planning and strategic decision-making?",
      type: "radio",
      category: "Strategic Thinking",
      options: [
        "Extensive data analysis and market research before making decisions",
        "Collaborative planning sessions with diverse stakeholder input",
        "Scenario planning with multiple contingency strategies",
        "Iterative approach with regular review and adjustment cycles",
        "Vision-driven planning with clear milestone-based execution"
      ]
    },
    {
      id: "learning_agility",
      question: "Describe a time when you had to quickly learn a new technology or skill for a project. How did you approach it?",
      type: "textarea",
      category: "Adaptability",
      placeholder: "Explain the situation, your learning strategy, resources used, timeline, and how you applied the new knowledge..."
    },
    {
      id: "collaboration_style",
      question: "Rate your comfort level with cross-functional collaboration and working with diverse teams",
      type: "scale",
      category: "Collaboration",
      scaleMin: 1,
      scaleMax: 10,
      scaleLabels: { min: "Prefer Solo Work", max: "Thrive in Teams" }
    }
  ];

  useEffect(() => {
    generateDetailedQuestions();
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
    return (
      <Card className="max-w-2xl mx-auto p-8 border border-gray-200 shadow-sm">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Generating Your Assessment</h3>
          <p className="text-gray-600 font-light">
            Creating comprehensive questions tailored to your goals...
          </p>
        </div>
      </Card>
    );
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
            Thank you for completing the comprehensive assessment. We're analyzing your responses to provide detailed insights.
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

  if (!currentQuestion) {
    return (
      <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
        <div className="text-center">
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </Card>
    );
  }

  const isAnswered = currentQuestion.type === 'certifications' 
    ? answers[currentQuestion.id] && answers[currentQuestion.id].length > 0
    : answers[currentQuestion.id];

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-gray-600 font-light">
            <span>Question {step + 1} of {questions.length}</span>
            <span className="ml-2 text-blue-600">• {currentQuestion.category}</span>
          </div>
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
                <Label htmlFor={option} className="font-light cursor-pointer text-sm leading-relaxed">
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
            className="min-h-32 font-light"
          />
        )}

        {currentQuestion.type === "certifications" && (
          <CertificationsSection
            certifications={answers[currentQuestion.id] || []}
            onCertificationsChange={handleAnswer}
          />
        )}

        {currentQuestion.type === "scale" && (
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{currentQuestion.scaleLabels?.min}</span>
              <span>{currentQuestion.scaleLabels?.max}</span>
            </div>
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={handleAnswer}
              className="flex justify-between"
            >
              {Array.from({ length: currentQuestion.scaleMax! - currentQuestion.scaleMin! + 1 }, (_, i) => {
                const value = (currentQuestion.scaleMin! + i).toString();
                return (
                  <div key={value} className="flex flex-col items-center space-y-2">
                    <RadioGroupItem value={value} id={value} />
                    <Label htmlFor={value} className="text-sm font-light cursor-pointer">
                      {value}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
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
          disabled={!isAnswered}
          className="bg-black text-white hover:bg-gray-800"
        >
          {step === questions.length - 1 ? "Complete Assessment" : "Next"}
        </Button>
      </div>
    </Card>
  );
}
