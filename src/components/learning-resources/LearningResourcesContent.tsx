
import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Award, Sparkles, Loader2 } from "lucide-react";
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
  
  // AI Search functionality
  const [aiSearchTerm, setAiSearchTerm] = useState("");
  const [aiResults, setAiResults] = useState<string>("");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(
      `AI-curated results for "${searchTerm}" in ${sections.find(s => s.key === activeSection)?.label} (Advanced recommendations powered by multi-agent AI system)`
    );
  };

  const handleAISearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiSearchTerm.trim()) return;

    setIsGeneratingAI(true);
    
    // Simulate comprehensive AI response
    setTimeout(() => {
      const comprehensiveResults = `
# AI-Powered Learning Recommendations for: "${aiSearchTerm}"

## 🎯 Personalized Learning Path

Based on your query about "${aiSearchTerm}", I've analyzed thousands of learning resources and career trajectories to provide you with a comprehensive roadmap.

### Immediate Next Steps (Week 1-2)
**Foundation Building:**
- Start with fundamentals through introductory courses
- Join relevant online communities for networking
- Set up a learning schedule with 30-45 minutes daily
- Create a dedicated workspace for focused learning

### Short-term Goals (1-3 Months)
**Skill Development:**
- Complete 2-3 beginner courses from top platforms
- Practice with hands-on projects
- Build a portfolio showcasing your learning
- Connect with mentors in the field

### Medium-term Objectives (3-6 Months)
**Advanced Learning:**
- Pursue intermediate to advanced coursework
- Attend virtual conferences or webinars
- Contribute to open-source projects or communities
- Start building a professional presence in the field

## 📚 Curated Resources by Learning Style

### Visual Learners
- **YouTube Channels**: Top educational channels with high-quality animations
- **Infographic Resources**: Visual summaries and mind maps
- **Interactive Platforms**: Gamified learning experiences
- **Video Courses**: Step-by-step visual tutorials

### Auditory Learners
- **Podcasts**: Industry expert interviews and discussions
- **Audiobooks**: Foundational texts in audio format
- **Webinars**: Live and recorded expert sessions
- **Study Groups**: Online discussion forums and meetups

### Kinesthetic Learners
- **Hands-on Labs**: Interactive coding environments
- **Project-based Learning**: Real-world application exercises
- **Workshops**: Practical skill-building sessions
- **Maker Spaces**: Physical and virtual creation environments

## 🏆 Recommended Learning Platforms

### Free Resources
1. **Khan Academy** - Structured, self-paced learning
2. **Coursera Audit Mode** - University-level courses
3. **edX** - MIT, Harvard, and other top institutions
4. **YouTube** - Vast library of tutorials and lectures
5. **GitHub** - Open-source projects and documentation

### Premium Platforms
1. **LinkedIn Learning** - Professional skill development
2. **Pluralsight** - Technology-focused training
3. **MasterClass** - Learn from industry leaders
4. **Udacity** - Career-focused nanodegrees
5. **Skillshare** - Creative and business skills

### Specialized Resources
1. **Industry-specific platforms** tailored to your field
2. **Professional associations** offering member resources
3. **University extension programs** for continuing education
4. **Corporate training programs** through your employer
5. **Mentorship platforms** for personalized guidance

## 💡 Learning Strategies for Maximum Impact

### The 80/20 Principle
Focus on the 20% of skills that will give you 80% of the results:
- Identify core competencies in your field
- Prioritize high-impact learning opportunities
- Avoid getting lost in less essential details
- Regularly reassess and adjust your focus

### Spaced Repetition
- Review material at increasing intervals
- Use flashcards for key concepts
- Apply the Feynman Technique (teach to learn)
- Regular self-testing and assessment

### Project-Based Learning
- Apply new skills to real-world projects
- Build a portfolio of work
- Seek feedback from experts
- Iterate and improve based on input

## 🌐 Building Your Learning Network

### Online Communities
- Reddit communities related to your topic
- Discord servers for real-time discussions
- LinkedIn groups for professional networking
- Stack Overflow for technical questions

### Professional Development
- Attend virtual conferences and meetups
- Follow thought leaders on social media
- Subscribe to industry newsletters
- Join professional associations

### Mentorship Opportunities
- Reach out to experts in your field
- Offer value in exchange for guidance
- Join formal mentorship programs
- Consider peer mentoring relationships

## 📊 Tracking Your Progress

### Quantitative Metrics
- Courses completed
- Certifications earned
- Projects finished
- Skills acquired

### Qualitative Assessment
- Confidence in new abilities
- Quality of work produced
- Feedback from peers and mentors
- Real-world application success

### Career Impact Measurement
- New opportunities that arise
- Increased responsibility at work
- Salary or role improvements
- Professional recognition received

## 🚀 Advanced Strategies

### Cross-Disciplinary Learning
- Identify skills from adjacent fields
- Look for transferable concepts
- Build unique skill combinations
- Develop innovative solutions

### Teaching Others
- Start a blog or YouTube channel
- Mentor junior learners
- Contribute to documentation
- Speak at meetups or conferences

### Continuous Innovation
- Stay current with industry trends
- Experiment with new tools and methods
- Participate in hackathons or competitions
- Propose new solutions at work

## 🎯 Action Plan Template

**Week 1:**
- [ ] Choose your primary learning platform
- [ ] Set up a learning schedule
- [ ] Join 2-3 relevant online communities
- [ ] Start your first course or tutorial

**Month 1:**
- [ ] Complete foundational learning materials
- [ ] Start your first project
- [ ] Connect with 5 people in your field
- [ ] Assess and adjust your learning plan

**Month 3:**
- [ ] Complete an intermediate course
- [ ] Finish 2-3 significant projects
- [ ] Attend a virtual conference or meetup
- [ ] Update your professional profiles

**Month 6:**
- [ ] Pursue advanced learning opportunities
- [ ] Build a comprehensive portfolio
- [ ] Seek mentorship or coaching
- [ ] Apply new skills in your current role

Remember: The key to successful learning is consistency, not perfection. Start with small, manageable steps and build momentum over time. Your curiosity about "${aiSearchTerm}" is the first step on an exciting journey of professional growth!
      `;
      
      setAiResults(comprehensiveResults);
      setIsGeneratingAI(false);
    }, 3000);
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

          {/* AI-Powered Open Search Section */}
          <Card className="max-w-4xl mx-auto p-8 border border-purple-200 shadow-sm mb-12 bg-gradient-to-br from-purple-50 to-indigo-50">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-purple-900 mb-2">AI Learning Assistant</h3>
              <p className="text-purple-700">Ask about any topic and get comprehensive learning recommendations</p>
            </div>

            <form onSubmit={handleAISearch} className="flex flex-col sm:flex-row gap-3 mb-6">
              <Input
                value={aiSearchTerm}
                onChange={(e) => setAiSearchTerm(e.target.value)}
                placeholder="Ask anything: 'machine learning', 'public speaking', 'blockchain', etc..."
                className="text-base border-purple-300 focus:border-purple-600 flex-1"
              />
              <Button 
                size="lg" 
                type="submit"
                disabled={isGeneratingAI || !aiSearchTerm.trim()}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8"
              >
                {isGeneratingAI ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get AI Recommendations
                  </>
                )}
              </Button>
            </form>

            {aiResults && (
              <div className="bg-white p-6 rounded-lg border border-purple-200 shadow-sm">
                <div className="prose prose-purple max-w-none">
                  <div className="whitespace-pre-line text-gray-700 leading-relaxed text-sm">
                    {aiResults}
                  </div>
                </div>
              </div>
            )}

            {!aiResults && !isGeneratingAI && (
              <div className="text-center text-purple-600 font-light italic">
                Enter any topic to get personalized learning paths, resource recommendations, and career insights
              </div>
            )}
          </Card>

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
