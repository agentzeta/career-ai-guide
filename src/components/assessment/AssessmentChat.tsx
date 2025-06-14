
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Message = { sender: "ai" | "user"; text: string };

const initialMessages: Message[] = [
  { sender: "ai", text: "Hi! Let's assess your skills. What is your current role?" },
];

export default function AssessmentChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;
    setMessages((msgs) => [
      ...msgs,
      { sender: "user", text: input },
      { sender: "ai", text: nextBotPrompt(input, msgs) },
    ]);
    setInput("");
  }

  function nextBotPrompt(userText: string, msgs: Message[]) {
    // Naive sample; in real life, integrate with LLM
    if (!msgs.some((m) => m.text.toLowerCase().includes("skills"))) {
      return "What are your top 3 skills you use at work?";
    }
    if (!msgs.some((m) => m.text.toLowerCase().includes("goal"))) {
      return "What is your next big career goal?";
    }
    return "Thanks! This helps us tailor your journey.";
  }

  return (
    <Card className="max-w-lg mx-auto p-4 space-y-4">
      <div className="h-56 overflow-y-auto border rounded p-2 bg-background">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`my-1 ${
              m.sender === "user" ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block px-3 py-1 rounded-lg ${
                m.sender === "user"
                  ? "bg-openai-green/20 text-openai-green"
                  : "bg-muted text-foreground"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex gap-2"
      >
        <input
          className="flex-1 border px-3 py-1 rounded"
          placeholder="Type your answer..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
        <Button type="submit">Send</Button>
      </form>
    </Card>
  );
}
