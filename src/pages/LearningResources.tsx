
import React, { useState } from "react";
import LearningResourcesBlankSlate from "@/components/learning-resources/LearningResourcesBlankSlate";
import LearningResourcesContent from "@/components/learning-resources/LearningResourcesContent";
import PlatformDialog from "@/components/learning-resources/PlatformDialog";

const resourceLinks = [
  { name: "Coursera", url: "https://www.coursera.org", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "edX", url: "https://www.edx.org", color: "bg-purple-100 border-purple-300 hover:bg-purple-200" },
  { name: "Udacity", url: "https://www.udacity.com", color: "bg-cyan-100 border-cyan-300 hover:bg-cyan-200" },
  { name: "Pluralsight", url: "https://www.pluralsight.com", color: "bg-pink-100 border-pink-300 hover:bg-pink-200" },
  { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "Khan Academy", url: "https://www.khanacademy.org", color: "bg-green-100 border-green-300 hover:bg-green-200" },
  { name: "FreeCodeCamp", url: "https://www.freecodecamp.org", color: "bg-orange-100 border-orange-300 hover:bg-orange-200" },
  { name: "NVIDIA Deep Learning", url: "https://www.nvidia.com/en-us/training/", color: "bg-emerald-100 border-emerald-300 hover:bg-emerald-200" },
  { name: "Microsoft Learn", url: "https://learn.microsoft.com", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "Google AI Education", url: "https://ai.google/education/", color: "bg-yellow-100 border-yellow-300 hover:bg-yellow-200" },
  { name: "AWS Training", url: "https://aws.amazon.com/training/", color: "bg-orange-100 border-orange-300 hover:bg-orange-200" },
  { name: "Hugging Face Learn", url: "https://huggingface.co/learn", color: "bg-yellow-100 border-yellow-300 hover:bg-yellow-200" },
  { name: "OpenAI Research", url: "https://openai.com/research/", color: "bg-gray-100 border-gray-300 hover:bg-gray-200" },
  { name: "Anthropic Research", url: "https://www.anthropic.com/research", color: "bg-indigo-100 border-indigo-300 hover:bg-indigo-200" },
  { name: "YouTube Education", url: "https://www.youtube.com/education", color: "bg-red-100 border-red-300 hover:bg-red-200" },
  { name: "DeepLearning.AI", url: "https://www.deeplearning.ai", color: "bg-violet-100 border-violet-300 hover:bg-violet-200" },
  { name: "IBM SkillsBuild", url: "https://skillsbuild.org", color: "bg-teal-100 border-teal-300 hover:bg-teal-200" },
  { name: "MIT OpenCourseWare", url: "https://ocw.mit.edu", color: "bg-slate-100 border-slate-300 hover:bg-slate-200" },
];

export default function LearningResources() {
  const [hasLearningPath, setHasLearningPath] = useState(false);
  const [embeddedPlatform, setEmbeddedPlatform] = useState<{name: string, url: string} | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const handlePlatformClick = (platform: {name: string, url: string}) => {
    // Always open in embedded dialog
    setEmbeddedPlatform(platform);
    setIsMaximized(false);
  };

  const closePlatform = () => {
    setEmbeddedPlatform(null);
    setIsMaximized(false);
  };

  const toggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };

  const openInNewTab = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!hasLearningPath) {
    return (
      <>
        <LearningResourcesBlankSlate 
          resourceLinks={resourceLinks}
          onPlatformClick={handlePlatformClick}
        />
        <PlatformDialog
          embeddedPlatform={embeddedPlatform}
          isMaximized={isMaximized}
          onClose={closePlatform}
          onToggleMaximize={toggleMaximize}
          onOpenInNewTab={openInNewTab}
        />
      </>
    );
  }

  return (
    <>
      <LearningResourcesContent 
        resourceLinks={resourceLinks}
        onPlatformClick={handlePlatformClick}
      />
      <PlatformDialog
        embeddedPlatform={embeddedPlatform}
        isMaximized={isMaximized}
        onClose={closePlatform}
        onToggleMaximize={toggleMaximize}
        onOpenInNewTab={openInNewTab}
      />
    </>
  );
}
