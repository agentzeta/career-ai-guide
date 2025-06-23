
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Brain, CheckCircle, Circle, ArrowRight, Target, Award } from 'lucide-react';

const SkillAssessment = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});

  const assessmentQuestions = [
    {
      id: 1,
      category: "Technical Skills",
      question: "How would you rate your proficiency in React.js?",
      options: [
        { id: 0, text: "Beginner - I'm just starting to learn", level: "Beginner" },
        { id: 1, text: "Intermediate - I can build basic applications", level: "Intermediate" },
        { id: 2, text: "Advanced - I can handle complex projects", level: "Advanced" },
        { id: 3, text: "Expert - I can mentor others and solve complex problems", level: "Expert" }
      ]
    },
    {
      id: 2,
      category: "Problem Solving",
      question: "When faced with a complex problem, what's your approach?",
      options: [
        { id: 0, text: "I need guidance to break it down", level: "Beginner" },
        { id: 1, text: "I can solve it with some research", level: "Intermediate" },
        { id: 2, text: "I systematically analyze and solve it", level: "Advanced" },
        { id: 3, text: "I can solve it efficiently and help others", level: "Expert" }
      ]
    },
    {
      id: 3,
      category: "Communication",
      question: "How comfortable are you presenting technical concepts?",
      options: [
        { id: 0, text: "I find it challenging", level: "Beginner" },
        { id: 1, text: "I can present to small groups", level: "Intermediate" },
        { id: 2, text: "I'm confident with larger audiences", level: "Advanced" },
        { id: 3, text: "I excel at explaining complex topics", level: "Expert" }
      ]
    }
  ];

  const handleAnswerSelect = (questionId: number, answerId: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }));
  };

  const handleNext = () => {
    if (currentStep < assessmentQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleFinish = () => {
    console.log('Assessment completed:', selectedAnswers);
    // Here you would typically process the results
  };

  const currentQuestion = assessmentQuestions[currentStep];
  const progress = ((currentStep + 1) / assessmentQuestions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Brain className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">Skill Assessment</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover your strengths and areas for improvement to create a personalized learning path
        </p>
      </div>

      {/* Progress */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600">
              Question {currentStep + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </Card>

      {/* Question */}
      <Card className="p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary" className="mb-2">
              {currentQuestion.category}
            </Badge>
            <h2 className="text-2xl font-semibold text-gray-900">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <div
                key={option.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedAnswers[currentQuestion.id] === option.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleAnswerSelect(currentQuestion.id, option.id)}
              >
                <div className="flex items-center space-x-3">
                  {selectedAnswers[currentQuestion.id] === option.id ? (
                    <CheckCircle className="w-5 h-5 text-blue-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-400" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option.text}</span>
                      <Badge variant="outline" className="ml-2">
                        {option.level}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep === assessmentQuestions.length - 1 ? (
              <Button
                onClick={handleFinish}
                disabled={!selectedAnswers[currentQuestion.id]}
                className="bg-green-600 hover:bg-green-700"
              >
                <Award className="w-4 h-4 mr-2" />
                Finish Assessment
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!selectedAnswers[currentQuestion.id]}
              >
                Next Question
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Assessment Benefits */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Personalized Learning</h3>
          <p className="text-sm text-gray-600">Get custom recommendations based on your skill level</p>
        </Card>
        <Card className="p-6 text-center">
          <Brain className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Identify Strengths</h3>
          <p className="text-sm text-gray-600">Discover what you excel at and build on those skills</p>
        </Card>
        <Card className="p-6 text-center">
          <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Track Progress</h3>
          <p className="text-sm text-gray-600">Monitor your improvement over time with detailed analytics</p>
        </Card>
      </div>
    </div>
  );
};

export default SkillAssessment;
