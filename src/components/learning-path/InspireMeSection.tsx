
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, Heart, Star, ChevronDown, ChevronUp } from 'lucide-react';

const InspireMeSection: React.FC = () => {
  const [inspiration, setInspiration] = useState<string>('');
  const [deepDive, setDeepDive] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingDeepDive, setIsGeneratingDeepDive] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);

  const generateInspiration = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation - in real app, this would call your AI service
    setTimeout(() => {
      const inspirations = [
        "🚀 Every expert was once a beginner. Your learning journey is a testament to your commitment to growth. Remember, the skills you're building today are the foundation of tomorrow's opportunities!",
        "✨ Success isn't just about reaching the destination—it's about who you become along the way. Each lesson learned, each challenge overcome, makes you stronger and more capable.",
        "🌟 Your career journey is unique to you. Don't compare your progress to others. Focus on your growth, celebrate small wins, and trust the process. You're exactly where you need to be.",
        "💡 The future belongs to those who never stop learning. By investing in yourself today, you're creating infinite possibilities for tomorrow. Keep pushing forward!",
        "🎯 Every skill you master opens new doors. Every challenge you face builds resilience. You're not just learning—you're transforming into the professional you're meant to be."
      ];
      
      const randomInspiration = inspirations[Math.floor(Math.random() * inspirations.length)];
      setInspiration(randomInspiration);
      setIsGenerating(false);
    }, 2000);
  };

  const generateDeepDive = async () => {
    setIsGeneratingDeepDive(true);
    
    // Simulate comprehensive AI response with generous token limit
    setTimeout(() => {
      const deepDiveContent = `
# The Psychology of Career Growth: Understanding Your Learning Journey

## The Neuroscience Behind Learning
When you embark on a learning journey, your brain undergoes remarkable changes. Neuroplasticity—your brain's ability to reorganize and form new neural connections—is most active when you challenge yourself with new skills and concepts. This biological process is the foundation of all career growth.

**Key Research Findings:**
- Adult brains can continue developing new neural pathways throughout life
- Deliberate practice creates stronger neural connections than passive learning
- Multi-modal learning (visual, auditory, kinesthetic) increases retention by up to 90%

## Building Resilience Through Learning
Career growth isn't just about acquiring technical skills—it's about developing emotional intelligence and resilience. Research from Stanford's Growth Mindset Institute shows that professionals who view challenges as opportunities rather than threats are 47% more likely to achieve their career goals.

**Practical Strategies:**
1. **Embrace the Learning Plateau**: Understand that progress isn't always linear
2. **Celebrate Small Wins**: Acknowledge micro-achievements to maintain motivation
3. **Reframe Setbacks**: View obstacles as data points for improvement

## The Compound Effect of Skill Building
Every skill you develop doesn't exist in isolation—it compounds with others to create unique value propositions. This is called "skill stacking," and it's how ordinary professionals become extraordinary.

**Example Skill Stacks:**
- Technical Writing + Data Analysis + Public Speaking = Technical Evangelist
- Project Management + UX Design + Psychology = Product Strategy Expert
- Finance + Technology + Communication = FinTech Consultant

## Industry Trends Shaping Future Careers
Understanding where industries are heading helps you make strategic learning decisions:

**Emerging Fields:**
- AI Ethics and Governance
- Sustainable Technology Solutions
- Digital Health and Wellness
- Remote Work Optimization
- Quantum Computing Applications

## Resources for Continued Growth

**Books:**
- "Peak: Secrets from the New Science of Expertise" by Anders Ericsson
- "Mindset: The New Psychology of Success" by Carol Dweck
- "The Compound Effect" by Darren Hardy

**Online Communities:**
- [Harvard Business Review's Learning & Development Hub](https://hbr.org/topic/learning)
- [MIT's Future of Work Institute](https://futureofwork.mit.edu/)
- [World Economic Forum's Future of Jobs Reports](https://www.weforum.org/reports/the-future-of-jobs-report-2023)

**Skill Assessment Tools:**
- [LinkedIn Skill Assessments](https://www.linkedin.com/help/linkedin/answer/94427)
- [Coursera Career Discovery](https://www.coursera.org/career-academy)
- [Google Career Certificates](https://grow.google/certificates/)

## Creating Your Personal Learning Ecosystem
Successful professionals don't just consume content—they create learning ecosystems. This includes:

1. **Input Sources**: Podcasts, books, courses, mentors
2. **Processing Methods**: Note-taking, reflection, discussion
3. **Output Channels**: Teaching others, writing, presentations
4. **Feedback Loops**: Peer review, performance metrics, self-assessment

Remember: Your career is a marathon, not a sprint. Every step forward, no matter how small, is progress toward your goals.
      `;
      
      setDeepDive(deepDiveContent);
      setIsGeneratingDeepDive(false);
    }, 3000);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-purple-900 mb-2">Need Some Inspiration?</h3>
        <p className="text-purple-700">Let AI motivate you on your learning journey</p>
      </div>

      <div className="text-center mb-6">
        <Button
          onClick={generateInspiration}
          disabled={isGenerating}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating Inspiration...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Inspire Me
            </>
          )}
        </Button>
      </div>

      {inspiration && (
        <div className="bg-white p-6 rounded-lg border border-purple-200 shadow-sm mb-4">
          <div className="flex items-start space-x-3">
            <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700 leading-relaxed">{inspiration}</p>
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
              className="border-purple-300 text-purple-700 hover:bg-purple-50"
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
        <div className="bg-white p-6 rounded-lg border border-purple-200 shadow-sm">
          {isGeneratingDeepDive ? (
            <div className="text-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-purple-600 mx-auto mb-4" />
              <p className="text-purple-700">Generating comprehensive insights...</p>
            </div>
          ) : (
            <div className="prose prose-purple max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                {deepDive}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default InspireMeSection;
