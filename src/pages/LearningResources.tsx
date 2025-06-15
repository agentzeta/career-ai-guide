
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, ExternalLink, Target, Award, X, Maximize2, Minimize2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const resourceLinks = [
  { name: "Coursera", url: "https://www.coursera.org", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "edX", url: "https://www.edx.org", color: "bg-purple-100 border-purple-300 hover:bg-purple-200" },
  { name: "Udacity", url: "https://www.udacity.com", color: "bg-cyan-100 border-cyan-300 hover:bg-cyan-200" },
  { name: "Pluralsight", url: "https://www.pluralsight.com", color: "bg-pink-100 border-pink-300 hover:bg-pink-200" },
  { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "Khan Academy", url: "https://www.khanacademy.org", color: "bg-green-100 border-green-300 hover:bg-green-200" },
  { name: "FreeCodeCamp", url: "https://www.freecodecamp.org", color: "bg-orange-100 border-orange-300 hover:bg-orange-200" },
  { name: "NVIDIA", url: "https://www.nvidia.com/en-us/training/", color: "bg-emerald-100 border-emerald-300 hover:bg-emerald-200" },
  { name: "Microsoft Learn", url: "https://learn.microsoft.com", color: "bg-blue-100 border-blue-300 hover:bg-blue-200" },
  { name: "Google AI", url: "https://ai.google/education/", color: "bg-yellow-100 border-yellow-300 hover:bg-yellow-200" },
  { name: "Amazon AWS", url: "https://aws.amazon.com/training/", color: "bg-orange-100 border-orange-300 hover:bg-orange-200" },
  { name: "Hugging Face", url: "https://huggingface.co/learn", color: "bg-yellow-100 border-yellow-300 hover:bg-yellow-200" },
  { name: "OpenAI", url: "https://openai.com/research/", color: "bg-gray-100 border-gray-300 hover:bg-gray-200" },
  { name: "Anthropic", url: "https://www.anthropic.com/research", color: "bg-indigo-100 border-indigo-300 hover:bg-indigo-200" },
  { name: "YouTube", url: "https://www.youtube.com/education", color: "bg-red-100 border-red-300 hover:bg-red-200" },
  { name: "DeepLearning.AI", url: "https://www.deeplearning.ai", color: "bg-violet-100 border-violet-300 hover:bg-violet-200" },
  { name: "IBM SkillsBuild", url: "https://skillsbuild.org", color: "bg-teal-100 border-teal-300 hover:bg-teal-200" },
  { name: "MIT OpenCourseWare", url: "https://ocw.mit.edu", color: "bg-slate-100 border-slate-300 hover:bg-slate-200" },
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
  const [hasLearningPath, setHasLearningPath] = useState(false);
  const [embeddedPlatform, setEmbeddedPlatform] = useState<{name: string, url: string} | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const handlePlatformClick = (platform: {name: string, url: string}) => {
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

  const BlankSlate = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <main className="pt-4">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-light text-blue-900 mb-4">Discover Learning Resources</h1>
            <p className="text-lg text-blue-700 font-light leading-relaxed">
              Create your learning path first to get AI-curated resources perfectly matched to your goals and current skill level.
            </p>
          </div>
          <div className="space-y-4">
            <Button 
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 text-base font-medium"
              onClick={() => window.location.href = '/learning-path'}
            >
              Create Learning Path
            </Button>
            <p className="text-sm text-blue-600">
              Get personalized course recommendations • Curated by AI
            </p>
          </div>
          
          <div className="mt-16">
            <h2 className="text-xl font-light text-blue-900 mb-6">Popular Learning Platforms</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {resourceLinks.map(link => (
                <button 
                  key={link.url} 
                  onClick={() => handlePlatformClick({name: link.name, url: link.url})}
                  className={`p-4 border rounded-lg transition-all text-center group ${link.color}`}
                >
                  <span className="text-gray-800 font-medium group-hover:text-black">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-gray-600 mx-auto mt-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="mt-16 mb-12">
            <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <div className="text-center">
                <Target className="w-12 h-12 mx-auto mb-4 text-white" />
                <h3 className="text-2xl font-light mb-4">Ready to Start Your Career Journey?</h3>
                <p className="text-blue-100 mb-6 max-w-lg mx-auto">
                  Join thousands of professionals who've accelerated their careers with AI-powered learning paths and personalized recommendations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/learning-path'}
                  >
                    Create Learning Path
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/skills'}
                  >
                    Take Skills Assessment
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );

  if (!hasLearningPath) {
    return (
      <>
        <BlankSlate />
        {embeddedPlatform && (
          <Dialog open={!!embeddedPlatform} onOpenChange={closePlatform}>
            <DialogContent 
              className={`p-0 border-0 ${isMaximized ? 'max-w-[95vw] w-[95vw] h-[95vh]' : 'max-w-4xl w-full h-[80vh]'}`}
            >
              <DialogHeader className="p-4 border-b bg-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-lg font-semibold">
                    {embeddedPlatform.name}
                  </DialogTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openInNewTab(embeddedPlatform.url)}
                      className="h-8 px-3 text-sm"
                    >
                      Open in New Tab
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleMaximize}
                      className="h-8 w-8 p-0"
                    >
                      {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={closePlatform}
                      className="h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </DialogHeader>
              <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                {/* Some platforms block iframe embedding, so we provide alternatives */}
                <div className="text-center p-8">
                  <div className="mb-4">
                    <ExternalLink className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      Visit {embeddedPlatform.name}
                    </h3>
                    <p className="text-gray-500 mb-6">
                      Due to security restrictions, this platform cannot be embedded directly.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <Button
                      onClick={() => openInNewTab(embeddedPlatform.url)}
                      className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2"
                    >
                      Open {embeddedPlatform.name}
                    </Button>
                    <p className="text-sm text-gray-400">
                      Opens in a new tab
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(
      `AI-curated results for "${searchTerm}" in ${sections.find(s => s.key === activeSection)?.label} (Advanced recommendations powered by multi-agent AI system)`
    );
  };

  return (
    <>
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

            <div className="text-center mb-12">
              <h2 className="text-xl font-light text-blue-900 mb-6">Featured Learning Platforms</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {resourceLinks.map(link => (
                  <button 
                    key={link.url} 
                    onClick={() => handlePlatformClick({name: link.name, url: link.url})}
                    className={`p-4 border rounded-lg transition-all text-center group ${link.color}`}
                  >
                    <span className="text-gray-800 font-medium group-hover:text-black">{link.name}</span>
                    <ExternalLink className="w-4 h-4 text-gray-600 mx-auto mt-2" />
                  </button>
                ))}
              </div>
            </div>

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

      {embeddedPlatform && (
        <Dialog open={!!embeddedPlatform} onOpenChange={closePlatform}>
          <DialogContent 
            className={`p-0 border-0 ${isMaximized ? 'max-w-[95vw] w-[95vw] h-[95vh]' : 'max-w-4xl w-full h-[80vh]'}`}
          >
            <DialogHeader className="p-4 border-b bg-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg font-semibold">
                  {embeddedPlatform.name}
                </DialogTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openInNewTab(embeddedPlatform.url)}
                    className="h-8 px-3 text-sm"
                  >
                    Open in New Tab
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleMaximize}
                    className="h-8 w-8 p-0"
                  >
                    {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={closePlatform}
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </DialogHeader>
            <div className="w-full h-full bg-gray-50 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="mb-4">
                  <ExternalLink className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    Visit {embeddedPlatform.name}
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Due to security restrictions, this platform cannot be embedded directly.
                  </p>
                </div>
                <div className="space-y-3">
                  <Button
                    onClick={() => openInNewTab(embeddedPlatform.url)}
                    className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2"
                  >
                    Open {embeddedPlatform.name}
                  </Button>
                  <p className="text-sm text-gray-400">
                    Opens in a new tab
                  </p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
