
import React from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Video, MessageSquare } from "lucide-react";

type Mode = "chat" | "video" | "questionnaire";

interface Props {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

const modes = [
  {
    key: "chat" as const,
    label: "Chat",
    icon: MessageSquare,
  },
  {
    key: "video" as const,
    label: "Video Interview",
    icon: Video,
  },
  {
    key: "questionnaire" as const,
    label: "Questionnaire",
    icon: BookOpen,
  },
];

export default function AssessmentModeSelector({ mode, setMode }: Props) {
  return (
    <div className="flex gap-2 mb-6 justify-center">
      {modes.map((opt) => (
        <Button
          key={opt.key}
          variant={mode === opt.key ? "secondary" : "outline"}
          onClick={() => setMode(opt.key)}
          className={`flex items-center gap-2 ${
            mode === opt.key
              ? "bg-openai-green/20 text-openai-green"
              : "hover:bg-openai-purple/10"
          }`}
        >
          <opt.icon size={18} />
          {opt.label}
        </Button>
      ))}
    </div>
  );
}
