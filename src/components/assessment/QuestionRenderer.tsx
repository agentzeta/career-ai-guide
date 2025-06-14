
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import CertificationsSection from "./CertificationsSection";
import { Question } from "@/services/questionGeneration";

interface QuestionRendererProps {
  question: Question;
  answer: any;
  onAnswerChange: (value: any) => void;
}

export default function QuestionRenderer({ question, answer, onAnswerChange }: QuestionRendererProps) {
  return (
    <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        {question.question}
      </h3>

      {question.type === "radio" && (
        <RadioGroup
          value={answer || ""}
          onValueChange={onAnswerChange}
          className="space-y-3"
        >
          {question.options?.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={option} />
              <Label htmlFor={option} className="font-light cursor-pointer text-sm leading-relaxed">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
      )}

      {question.type === "textarea" && (
        <Textarea
          value={answer || ""}
          onChange={(e) => onAnswerChange(e.target.value)}
          placeholder={question.placeholder}
          className="min-h-32 font-light"
        />
      )}

      {question.type === "certifications" && (
        <CertificationsSection
          certifications={answer || []}
          onCertificationsChange={onAnswerChange}
        />
      )}

      {question.type === "scale" && (
        <div className="space-y-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>{question.scaleLabels?.min}</span>
            <span>{question.scaleLabels?.max}</span>
          </div>
          <RadioGroup
            value={answer || ""}
            onValueChange={onAnswerChange}
            className="flex justify-between"
          >
            {Array.from({ length: question.scaleMax! - question.scaleMin! + 1 }, (_, i) => {
              const value = (question.scaleMin! + i).toString();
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
  );
}
