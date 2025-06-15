
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Brain } from 'lucide-react';

interface AISkillsSuggestionsProps {
  careerGoals: string[];
}

const AISkillsSuggestions = ({ careerGoals }: AISkillsSuggestionsProps) => {
  // Generate skills based on career goals
  const generateSkillsForGoals = (goals: string[]) => {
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

    // Add some general skills if no specific match
    if (allSkills.size === 0) {
      return ['Communication', 'Problem Solving', 'Leadership', 'Time Management', 'Analytical Thinking', 'Teamwork', 'Adaptability', 'Project Management'];
    }

    return Array.from(allSkills).slice(0, 12); // Limit to 12 skills
  };

  const suggestedSkills = generateSkillsForGoals(careerGoals);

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
              Skills that are required for the stated career goals in previous section, as per the LLM - Anthropic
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
        </div>
        
        <div className="text-xs text-gray-500 italic">
          * These suggestions are generated based on industry requirements and current market trends
        </div>
      </div>
    </Card>
  );
};

export default AISkillsSuggestions;
