
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, ExternalLink } from "lucide-react";

const resourceLinks = [
  { name: "Coursera", url: "https://www.coursera.org" },
  { name: "edX", url: "https://www.edx.org" },
  { name: "Udacity", url: "https://www.udacity.com" },
  { name: "Pluralsight", url: "https://www.pluralsight.com" },
  { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning" },
  { name: "Khan Academy", url: "https://www.khanacademy.org" },
  { name: "FreeCodeCamp", url: "https://www.freecodecamp.org" },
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
  const [hasLearningPath, setHasLearningPath] = useState(false); // This will be determined by actual user data

  const BlankSlate = () => (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Discover Learning Resources</h1>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Create your learning path first to get AI-curated resources perfectly matched to your goals and current skill level.
            </p>
          </div>
          <div className="space-y-4">
            <Button 
              size="lg"
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
              onClick={() => window.location.href = '/learning-path'}
            >
              Create Learning Path
            </Button>
            <p className="text-sm text-gray-500">
              Get personalized course recommendations • Curated by AI
            </p>
          </div>
          
          {/* Browse popular resources */}
          <div className="mt-16">
            <h2 className="text-xl font-light text-gray-900 mb-6">Popular Learning Platforms</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {resourceLinks.map(link => (
                <a 
                  key={link.url} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow text-center group"
                >
                  <span className="text-gray-700 font-medium group-hover:text-black">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 mx-auto mt-2" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  if (!hasLearningPath) {
    return <BlankSlate />;
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(
      `AI-curated results for "${searchTerm}" in ${sections.find(s => s.key === activeSection)?.label} (Advanced recommendations powered by multi-agent AI system)`
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Learning Resources</h1>
            <p className="text-lg text-gray-600 font-light">
              AI-curated resources perfectly matched to your learning path
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {sections.map((section) => (
              <Button
                key={section.key}
                variant={activeSection === section.key ? "default" : "ghost"}
                className={`rounded-full px-6 py-2 font-medium transition ${
                  activeSection === section.key 
                    ? "bg-black text-white hover:bg-gray-800" 
                    : "text-gray-600 hover:text-black hover:bg-gray-100"
                }`}
                onClick={() => setActiveSection(section.key)}
              >
                {section.label}
              </Button>
            ))}
          </div>

          {/* Search */}
          <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm mb-12">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search for ${sections.find(s => s.key === activeSection)?.label.toLowerCase()}...`}
                className="text-base border-gray-300 focus:border-black"
              />
              <Button 
                size="lg" 
                type="submit" 
                className="bg-black text-white hover:bg-gray-800 flex items-center gap-2 px-6"
              >
                <Search size={16} />
                Search
              </Button>
            </form>
            
            <div className="min-h-[80px] mt-6">
              {output ? (
                <div className="animate-fade-in">
                  <p className="text-gray-900 font-light">{output}</p>
                </div>
              ) : (
                <div className="text-gray-500 font-light italic">
                  Enter a keyword to get AI-powered resource recommendations
                </div>
              )}
            </div>
          </Card>

          {/* Resource links */}
          <div className="text-center">
            <h2 className="text-xl font-light text-gray-900 mb-6">Featured Learning Platforms</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {resourceLinks.map(link => (
                <a 
                  key={link.url} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow text-center group"
                >
                  <span className="text-gray-700 font-medium group-hover:text-black">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 mx-auto mt-2" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
