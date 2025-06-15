
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Brain, Loader2 } from 'lucide-react';

interface AISkillsSuggestionsProps {
  careerGoals: string[];
}

const AISkillsSuggestions = ({ careerGoals }: AISkillsSuggestionsProps) => {
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (careerGoals.length > 0) {
      generateSkills();
    } else {
      setSuggestedSkills([]);
    }
  }, [careerGoals]);

  const getAPIKey = (provider: string) => {
    const savedKeys = localStorage.getItem('user_api_keys');
    if (savedKeys) {
      const keys = JSON.parse(savedKeys);
      return keys[provider];
    }
    return null;
  };

  const generateSkills = async () => {
    setIsLoading(true);
    try {
      const geminiKey = getAPIKey('gemini');
      
      if (geminiKey) {
        // Use Google Gemini API
        const prompt = `Based on the career goals: ${careerGoals.join(', ')}, list 8-12 key skills that would be essential for success in these roles. Focus on both technical and soft skills. Return only a comma-separated list of skills without any additional text or formatting.`;
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 200,
            }
          })
        });

        if (response.ok) {
          const data = await response.json();
          const skillsText = data.candidates[0]?.content?.parts[0]?.text || '';
          const skills = skillsText.split(',').map((skill: string) => skill.trim()).filter((skill: string) => skill.length > 0);
          setSuggestedSkills(skills.slice(0, 12));
        } else {
          throw new Error('Failed to generate skills with Gemini API');
        }
      } else {
        // Fallback to static skills if no API key
        setSuggestedSkills(getFallbackSkills(careerGoals));
      }
    } catch (error) {
      console.error('Error generating skills:', error);
      // Fallback to static skills if API fails
      setSuggestedSkills(getFallbackSkills(careerGoals));
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackSkills = (goals: string[]) => {
    const skillsMap: Record<string, string[]> = {
      'software-engineer': ['JavaScript', 'Python', 'React', 'Node.js', 'Database Design', 'System Architecture', 'Git', 'API Development'],
      'data-scientist': ['Python', 'R', 'Machine Learning', 'Statistics', 'SQL', 'Data Visualization', 'TensorFlow', 'Pandas'],
      'product-manager': ['Product Strategy', 'User Research', 'Data Analysis', 'Project Management', 'A/B Testing', 'Roadmap Planning', 'Stakeholder Management'],
      'designer': ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research', 'Design Systems', 'Usability Testing'],
      'marketing': ['Digital Marketing', 'SEO/SEM', 'Content Marketing', 'Social Media', 'Analytics', 'Email Marketing', 'Brand Strategy'],
      'sales': ['CRM Management', 'Lead Generation', 'Negotiation', 'Customer Relations', 'Sales Strategy', 'Pipeline Management'],
      'consulting': ['Problem Solving', 'Strategic Thinking', 'Client Management', 'Business Analysis', 'Presentation Skills', 'Industry Knowledge'],
      'finance': ['Financial Analysis', 'Excel/Modeling', 'Risk Management', 'Accounting', 'Investment Analysis', 'Financial Planning'],
      'healthcare': ['Clinical Knowledge', 'Patient Care', 'Medical Technology', 'Healthcare Regulations', 'Communication', 'Critical Thinking'],
      'education': ['Curriculum Development', 'Classroom Management', 'Educational Technology', 'Assessment Design', 'Student Engagement'],
      'entrepreneurship': ['Business Planning', 'Market Research', 'Fundraising', 'Leadership', 'Innovation', 'Risk Assessment', 'Networking'],
      'research': ['Research Methodology', 'Data Analysis', 'Technical Writing', 'Literature Review', 'Statistical Analysis', 'Grant Writing']
    };

    const allSkills = new Set<string>();
    
    goals.forEach(goal => {
      const goalKey = goal.toLowerCase().replace(/\s+/g, '-');
      if (skillsMap[goalKey]) {
        skillsMap[goalKey].forEach(skill => allSkills.add(skill));
      }
    });

    if (allSkills.size === 0) {
      return ['Communication', 'Problem Solving', 'Leadership', 'Time Management', 'Analytical Thinking', 'Teamwork', 'Adaptability', 'Project Management'];
    }

    return Array.from(allSkills).slice(0, 12);
  };

  if (careerGoals.length === 0) {
    return null;
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">AI-Generated Skills</h3>
            <p className="text-sm text-gray-600">
              Skills dynamically generated based on your career goals using AI
            </p>
          </div>
        </div>
        
        <div className="bg-white/70 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">
              Recommended for: {careerGoals.join(', ')}
            </span>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-purple-600 mr-2" />
              <span className="text-purple-700">Generating skills with AI...</span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {suggestedSkills.map((skill, index) => (
                <Badge 
                  key={index}
                  variant="secondary"
                  className="bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-500 italic">
          * Generated using Google Gemini AI based on current market trends and industry requirements
        </div>
      </div>
    </Card>
  );
};

export default AISkillsSuggestions;
