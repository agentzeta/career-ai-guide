
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Award } from "lucide-react";
import PlatformGrid from "./PlatformGrid";

interface LearningResourcesContentProps {
  resourceLinks: Array<{name: string, url: string, color: string}>;
  onPlatformClick: (platform: {name: string, url: string}) => void;
}

const sections = [
  { label: "Courses", key: "courses" },
  { label: "Videos", key: "videos" },
  { label: "Research Papers", key: "papers" },
  { label: "Market Reports", key: "markets" },
  { label: "Industry Guides", key: "guides" },
  { label: "Miscellaneous", key: "misc" },
];

export default function LearningResourcesContent({ 
  resourceLinks, 
  onPlatformClick 
}: LearningResourcesContentProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState(sections[0].key);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(
      `AI-curated results for "${searchTerm}" in ${sections.find(s => s.key === activeSection)?.label} (Advanced recommendations powered by multi-agent AI system)`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <main className="pt-4">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-blue-900 mb-4">Learning Resources</h1>
            <p className="text-lg text-blue-700 font-light">
              AI-curated resources perfectly matched to your learning path
            </p>
          </div>

          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {sections.map((section) => (
              <Button
                key={section.key}
                variant={activeSection === section.key ? "default" : "ghost"}
                className={`rounded-full px-6 py-2 font-medium transition ${
                  activeSection === section.key 
                    ? "bg-blue-600 text-white hover:bg-blue-700" 
                    : "text-blue-600 hover:text-blue-800 hover:bg-blue-100"
                }`}
                onClick={() => setActiveSection(section.key)}
              >
                {section.label}
              </Button>
            ))}
          </div>

          <Card className="max-w-2xl mx-auto p-6 border border-blue-200 shadow-sm mb-12 bg-white">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search for ${sections.find(s => s.key === activeSection)?.label.toLowerCase()}...`}
                className="text-base border-blue-300 focus:border-blue-600"
              />
              <Button 
                size="lg" 
                type="submit" 
                className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 px-6"
              >
                <Search size={16} />
                Search
              </Button>
            </form>
            
            <div className="min-h-[80px] mt-6">
              {output ? (
                <div className="animate-fade-in">
                  <p className="text-blue-900 font-light">{output}</p>
                </div>
              ) : (
                <div className="text-blue-600 font-light italic">
                  Enter a keyword to get AI-powered resource recommendations
                </div>
              )}
            </div>
          </Card>

          <PlatformGrid 
            resourceLinks={resourceLinks}
            onPlatformClick={onPlatformClick}
            title="Featured Learning Platforms"
          />

          {/* Call to Action Section */}
          <div className="mb-12">
            <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <div className="text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-white" />
                <h3 className="text-2xl font-light mb-4">Accelerate Your Learning Journey</h3>
                <p className="text-blue-100 mb-6 max-w-lg mx-auto">
                  Get personalized recommendations and track your progress with our AI-powered career development platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/dashboard'}
                  >
                    View Dashboard
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/interview'}
                  >
                    Practice Interviews
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
