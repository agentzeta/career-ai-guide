
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Message = { sender: "ai" | "user"; text: string };

const initialMessages: Message[] = [
  { sender: "ai", text: "Hi! Let's assess your skills. What is your current role?" },
];

interface AssessmentChatProps {
  onComplete?: (responses: any) => void;
}

export default function AssessmentChat({ onComplete }: AssessmentChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [questionCount, setQuestionCount] = useState(0);

  function sendMessage() {
    if (!input.trim()) return;
    
    const newMessages = [
      ...messages,
      { sender: "user" as const, text: input },
      { sender: "ai" as const, text: nextBotPrompt(input, messages) },
    ];
    
    setMessages(newMessages);
    setQuestionCount(prev => prev + 1);
    setInput("");

    // Complete assessment after 5 questions
    if (questionCount >= 4 && onComplete) {
      setTimeout(() => {
        onComplete({ messages: newMessages, mode: 'chat' });
      }, 2000);
    }
  }

  function nextBotPrompt(userText: string, msgs: Message[]) {
    const questionNumber = questionCount + 1;
    
    switch (questionNumber) {
      case 1:
        return "What are your top 3 skills you use at work?";
      case 2:
        return "Describe a challenging project you've worked on recently. What was your role?";
      case 3:
        return "How do you approach learning new technologies or skills?";
      case 4:
        return "What is your next big career goal?";
      case 5:
        return "Perfect! I'm analyzing your responses to provide detailed insights. This will take a moment...";
      default:
        return "Thanks! This helps us tailor your journey.";
    }
  }

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="h-80 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 mb-6">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`my-3 ${
              m.sender === "user" ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block px-4 py-2 rounded-lg max-w-xs font-light ${
                m.sender === "user"
                  ? "bg-black text-white"
                  : "bg-white text-gray-900 border border-gray-200"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
      
      {questionCount < 5 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-3"
        >
          <input
            className="flex-1 border border-gray-300 px-4 py-2 rounded-lg font-light focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            placeholder="Type your answer..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
          />
          <Button type="submit" className="bg-black text-white hover:bg-gray-800">
            Send
          </Button>
        </form>
      )}
    </Card>
  );
}
