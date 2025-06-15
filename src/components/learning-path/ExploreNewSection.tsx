
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Compass, Loader2, Search, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';

const ExploreNewSection: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [exploration, setExploration] = useState<string>('');
  const [deepDive, setDeepDive] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingDeepDive, setIsGeneratingDeepDive] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);

  const exploreKeywords = async () => {
    if (!keywords.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation - in real app, this would call your AI service
    setTimeout(() => {
      const explorations = {
        'space': "🚀 The cosmos is vast and full of mysteries! Did you know that space technology has led to innovations like memory foam, water purification systems, and even cordless tools? Exploring space science could open doors to aerospace engineering, astrophysics, or even space tourism industries!",
        'music': "🎵 Music is the universal language that transcends boundaries! The intersection of music and technology is creating exciting career paths in audio engineering, music therapy, AI-generated compositions, and even neuromusicology. Your musical curiosity could lead to surprising career opportunities!",
        'art': "🎨 Art isn't just creativity—it's problem-solving, visual communication, and innovation! Digital art, UX/UI design, art therapy, and creative technology are booming fields. Your artistic interests could complement any career path by enhancing your creative thinking skills!",
        'cooking': "👨‍🍳 The culinary world has exploded with innovation! Food science, nutritional technology, restaurant management systems, and sustainable agriculture are growing fields. Your passion for cooking could lead to careers in food tech, nutrition consulting, or hospitality technology!",
        'gaming': "🎮 Gaming is one of the fastest-growing industries! Game development, esports management, virtual reality, and gamification of education are creating countless opportunities. Your gaming interests could translate into careers in software development, psychology, or digital marketing!"
      };
      
      const defaultExploration = `🌟 "${keywords}" is a fascinating area to explore! This interest could connect to various career paths through creative thinking, problem-solving skills, and innovative applications. Consider how this passion might intersect with technology, education, research, or entrepreneurship. Your curiosity is your superpower!`;
      
      const keywordLower = keywords.toLowerCase();
      let response = defaultExploration;
      
      for (const [key, value] of Object.entries(explorations)) {
        if (keywordLower.includes(key)) {
          response = value;
          break;
        }
      }
      
      setExploration(response);
      setIsGenerating(false);
    }, 2000);
  };

  const generateDeepDive = async () => {
    setIsGeneratingDeepDive(true);
    
    // Simulate comprehensive AI response
    setTimeout(() => {
      const deepDiveContent = `
# Deep Dive: ${keywords.charAt(0).toUpperCase() + keywords.slice(1)} and Career Innovation

## The Intersection of Passion and Profession
Your curiosity about "${keywords}" reveals an important truth: the most fulfilling careers often emerge from the intersection of personal interests and professional opportunities. This isn't just philosophical—it's backed by research from Harvard Business School showing that professionals who align their passions with their work are 3x more likely to achieve long-term career satisfaction.

## Emerging Career Opportunities
The modern economy rewards those who can bridge seemingly unrelated fields. Here's how your interest in "${keywords}" could translate into career opportunities:

### Direct Applications
- **Industry-Specific Roles**: Traditional careers directly related to your interest
- **Research & Development**: Academic or corporate research positions
- **Consulting**: Advising businesses on industry trends and innovations
- **Content Creation**: Writing, blogging, or creating educational content

### Interdisciplinary Opportunities
- **Technology Integration**: How can tech enhance or disrupt this field?
- **Education & Training**: Teaching others about your area of interest
- **Policy & Advocacy**: Shaping regulations or public opinion
- **Entrepreneurship**: Starting a business that serves this community

## The Innovation Mindset
Curiosity about diverse topics develops what researchers call "associative thinking"—the ability to connect ideas across different domains. This cognitive skill is highly valued in:

- **Product Development**: Creating solutions that cross traditional boundaries
- **Strategic Planning**: Seeing connections others miss
- **Problem Solving**: Applying insights from one field to another
- **Leadership**: Understanding diverse perspectives and markets

## Building Your Knowledge Portfolio
Consider your interest in "${keywords}" as part of a larger "knowledge portfolio." Just like financial diversification, intellectual diversification makes you more resilient and valuable in the job market.

**Action Steps:**
1. **Deep Learning**: Spend 30 minutes daily exploring this topic
2. **Community Engagement**: Join online forums or local groups
3. **Skill Transfer**: Identify transferable skills from this interest
4. **Networking**: Connect with professionals in related fields
5. **Documentation**: Keep a learning journal of insights and connections

## Industry Analysis and Trends
Let's examine the current landscape around "${keywords}":

### Market Size and Growth
- Global market trends and projections
- Key players and innovators in the space
- Emerging technologies and disruptions
- Geographic hotspots for development

### Skills in Demand
- Technical competencies valued in this field
- Soft skills that complement technical knowledge
- Certifications or qualifications that add credibility
- Cross-functional skills that increase your value

## Creating Your Learning Path
Transform curiosity into career capital with a structured approach:

### Phase 1: Foundation Building (Weeks 1-4)
- **Research**: Comprehensive overview of the field
- **Vocabulary**: Learn the language and terminology
- **Key Players**: Identify thought leaders and innovators
- **Trends**: Understand current developments and future directions

### Phase 2: Skill Development (Weeks 5-12)
- **Core Competencies**: Develop fundamental skills
- **Tools & Technologies**: Learn relevant software or platforms
- **Projects**: Create something tangible to demonstrate knowledge
- **Feedback**: Get input from experts or communities

### Phase 3: Integration & Application (Weeks 13-24)
- **Real-World Application**: Apply learning to current role or projects
- **Network Building**: Connect with professionals in the field
- **Thought Leadership**: Share insights through writing or speaking
- **Career Positioning**: Update your professional profiles and resume

## Resources for Deeper Exploration

### Essential Reading
- Industry publications and trade magazines
- Academic journals and research papers
- Biographies of industry pioneers
- Trend analysis reports from consulting firms

### Online Learning Platforms
- [Coursera](https://www.coursera.org) - University-level courses
- [edX](https://www.edx.org) - MIT, Harvard, and other top institutions
- [MasterClass](https://www.masterclass.com) - Learn from industry leaders
- [Udacity](https://www.udacity.com) - Tech-focused nanodegrees

### Professional Communities
- LinkedIn groups related to your interest
- Reddit communities and subreddits
- Discord servers for real-time discussions
- Local meetups and professional associations

### Conferences and Events
- Annual industry conferences
- Virtual summits and webinars
- Workshops and masterclasses
- Networking events and meetups

## Measuring Your Progress
Track your journey with both quantitative and qualitative metrics:

**Knowledge Metrics:**
- Books read, courses completed
- Certifications earned
- Projects completed
- Skills acquired

**Network Metrics:**
- Professional connections made
- Mentors or advisors gained
- Speaking opportunities
- Collaboration projects

**Impact Metrics:**
- How has this knowledge enhanced your current role?
- What new opportunities have emerged?
- How has your perspective on your industry changed?
- What unique value do you now provide?

## The Long-Term Vision
Remember that exploring "${keywords}" isn't just about immediate career gains—it's about becoming a more well-rounded, innovative professional. The insights you gain, the thinking patterns you develop, and the connections you make will compound over time.

Your curiosity today could be the foundation for tomorrow's breakthrough innovation. Keep exploring, keep learning, and keep connecting the dots between your diverse interests and your professional growth.

**Final Thought:** The future belongs to the curious. By nurturing your interest in "${keywords}", you're not just learning about a topic—you're developing the intellectual agility that will serve you throughout your career.
      `;
      
      setDeepDive(deepDiveContent);
      setIsGeneratingDeepDive(false);
    }, 3000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      exploreKeywords();
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
            <Compass className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-emerald-900 mb-2">Explore Something New</h3>
        <p className="text-emerald-700">Enter any topic that sparks your curiosity</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex space-x-3">
          <Input
            placeholder="e.g., space, music, art, cooking, gaming..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button
            onClick={exploreKeywords}
            disabled={isGenerating || !keywords.trim()}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {exploration && (
        <div className="bg-white p-6 rounded-lg border border-emerald-200 shadow-sm mb-4">
          <div className="flex items-start space-x-3">
            <Lightbulb className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-emerald-900 mb-2">AI Exploration</h4>
              <p className="text-gray-700 leading-relaxed">{exploration}</p>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <Button
              onClick={() => {
                setShowDeepDive(!showDeepDive);
                if (!showDeepDive && !deepDive) {
                  generateDeepDive();
                }
              }}
              variant="outline"
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
            >
              {showDeepDive ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Hide Deep Dive
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 mr-2" />
                  Go Down the Rabbit Hole
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {showDeepDive && (
        <div className="bg-white p-6 rounded-lg border border-emerald-200 shadow-sm">
          {isGeneratingDeepDive ? (
            <div className="text-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mx-auto mb-4" />
              <p className="text-emerald-700">Generating comprehensive analysis...</p>
            </div>
          ) : (
            <div className="prose prose-emerald max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed text-sm">
                {deepDive}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default ExploreNewSection;
