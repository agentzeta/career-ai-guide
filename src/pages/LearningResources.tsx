
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const resourceLinks = [
  { name: "Hugging Face", url: "https://huggingface.co" },
  { name: "NVIDIA", url: "https://www.nvidia.com" },
  { name: "Microsoft", url: "https://www.microsoft.com/en-us/ai" },
  { name: "Google", url: "https://cloud.google.com/ai" },
  { name: "Amazon", url: "https://aws.amazon.com/machine-learning/" },
  { name: "OpenAI", url: "https://www.openai.com/" },
  { name: "Anthropic", url: "https://www.anthropic.com/" },
];

const sections = [
  { label: "Courses", key: "courses" },
  { label: "Videos", key: "videos" },
  { label: "Research Papers", key: "papers" },
  { label: "Market Reports", key: "markets" },
  { label: "Industry Guides", key: "guides" },
  { label: "Miscellaneous", key: "misc" },
];

export default function LearningResources() {
  const [searchTerm, setSearchTerm] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState(sections[0].key);

  // For now, mock LLM output; integration to follow
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(
      `Results for "${searchTerm}" in ${sections.find(s => s.key === activeSection)?.label} (LLM/API integration coming soon!)`
    );
  };

  return (
    <div className="min-h-screen bg-white font-playfair">
      <Navigation />
      <main className="max-w-4xl mx-auto pt-18 px-4 pb-12">
        <h1 className="text-4xl font-bold mt-24 mb-2 text-center tracking-tight">Learning Resources</h1>
        <p className="mb-6 text-center text-xl text-gray-700 font-light">A curated list of the best resources to accelerate your career</p>
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {sections.map((section) => (
            <Button
              key={section.key}
              variant={activeSection === section.key ? "secondary" : "ghost"}
              className={`rounded-full px-5 font-medium transition ${activeSection === section.key ? "bg-black text-white" : "text-black"}`}
              onClick={() => setActiveSection(section.key)}
            >
              {section.label}
            </Button>
          ))}
        </div>
        {/* Search/chat */}
        <Card className="p-6 bg-gray-50 shadow-sm border border-gray-200 mx-auto max-w-2xl">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search for ${sections.find(s => s.key === activeSection)?.label.toLowerCase()}...`}
              className="rounded-md border-gray-300 text-lg"
            />
            <Button size="lg" type="submit" className="flex items-center gap-1 text-base rounded-md">
              <Search size={18} /> Search
            </Button>
          </form>
          <div className="min-h-[80px] mt-4 text-base flex flex-col gap-2">
            {output ? (
              <div className="animate-fade-in">
                <p className="text-gray-900">{output}</p>
                {/* Placeholder for future LLM/API resource list with links */}
              </div>
            ) : (
              <div className="text-gray-400 italic">Enter a keyword and click Search to get resources.</div>
            )}
          </div>
        </Card>
        {/* Resource links */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {resourceLinks.map(link => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
              className="inline-block px-5 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold hover:bg-black hover:text-white transition shadow-sm">
              {link.name}
            </a>
          ))}
        </div>
        <div className="mt-14 mb-4 text-center text-sm text-gray-400">
          Discover top resources from leading AI/ML providers and research organizations.
        </div>
      </main>
    </div>
  );
}
