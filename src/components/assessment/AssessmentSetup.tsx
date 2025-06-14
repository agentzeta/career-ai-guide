
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';
import { Brain, Target, Users, Code, MessageSquare, TrendingUp, Loader2 } from 'lucide-react';

interface AssessmentSetupProps {
  onSetupComplete: (criteria: string[]) => void;
}

const AssessmentSetup: React.FC<AssessmentSetupProps> = ({ onSetupComplete }) => {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [generatedCriteria, setGeneratedCriteria] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { analyzeSkills } = useAIOrchestrator();

  const careerGoals = [
    {
      id: 'software_engineer',
      title: 'Software Engineer',
      description: 'Frontend, backend, or full-stack development roles',
      icon: Code
    },
    {
      id: 'tech_lead',
      title: 'Technical Lead',
      description: 'Leading technical teams and architecture decisions',
      icon: Users
    },
    {
      id: 'product_manager',
      title: 'Product Manager',
      description: 'Managing product strategy and development',
      icon: Target
    },
    {
      id: 'data_scientist',
      title: 'Data Scientist',
      description: 'Analytics, machine learning, and data insights',
      icon: Brain
    },
    {
      id: 'consultant',
      title: 'Consultant',
      description: 'Strategic advisory and problem-solving roles',
      icon: MessageSquare
    },
    {
      id: 'entrepreneur',
      title: 'Entrepreneur',
      description: 'Starting and scaling your own business',
      icon: TrendingUp
    }
  ];

  const skillAreas = [
    'Technical Skills',
    'Leadership & Management',
    'Communication',
    'Problem Solving',
    'Strategic Thinking',
    'Project Management',
    'Industry Knowledge',
    'Analytical Skills',
    'Creativity & Innovation',
    'Adaptability'
  ];

  const generateComprehensiveCriteria = async () => {
    if (!selectedGoal) return;
    
    setIsGenerating(true);
    try {
      const goalTitle = careerGoals.find(g => g.id === selectedGoal)?.title || selectedGoal;
      const areasToAssess = selectedAreas.length > 0 ? selectedAreas : skillAreas;
      
      const prompt = `Generate an exhaustive list of specific, measurable assessment criteria for evaluating a candidate's suitability for a ${goalTitle} role. 

For each of these skill areas: ${areasToAssess.join(', ')}

Provide detailed, granular criteria that can be objectively assessed. Include:
- Core competencies and sub-skills
- Industry-specific knowledge areas
- Behavioral indicators
- Technical proficiencies where applicable
- Soft skills and interpersonal abilities
- Decision-making capabilities
- Problem-solving approaches
- Leadership qualities (if relevant)
- Communication styles and effectiveness
- Adaptability and learning agility

Return a comprehensive list of specific assessment criteria, each focused and measurable.`;

      const response = await analyzeSkills({ prompt }, `${goalTitle} Assessment Criteria`);
      
      if (response.analysis) {
        // Parse the response to extract criteria
        const criteriaText = response.analysis;
        const criteria = criteriaText
          .split('\n')
          .filter(line => line.trim().length > 0 && (line.includes('-') || line.includes('•') || line.match(/^\d+\./)))
          .map(line => line.replace(/^[-•\d.]\s*/, '').trim())
          .filter(criterion => criterion.length > 10);
        
        setGeneratedCriteria(criteria);
      }
    } catch (error) {
      console.error('Error generating criteria:', error);
      // Fallback to basic criteria
      setGeneratedCriteria([
        'Technical proficiency and coding skills',
        'Problem-solving and analytical thinking',
        'Communication and presentation abilities',
        'Leadership and team collaboration',
        'Project management and organization',
        'Industry knowledge and trends awareness',
        'Adaptability and continuous learning',
        'Strategic thinking and decision making',
        'Creative and innovative approach',
        'Professional experience and achievements'
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAreaToggle = (area: string, checked: boolean) => {
    if (checked) {
      setSelectedAreas(prev => [...prev, area]);
    } else {
      setSelectedAreas(prev => prev.filter(a => a !== area));
    }
  };

  const handleContinue = () => {
    const finalCriteria = generatedCriteria.length > 0 ? generatedCriteria : selectedAreas;
    onSetupComplete(finalCriteria);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="p-8 border border-gray-200 shadow-sm">
        <h3 className="text-2xl font-light text-gray-900 mb-6">Choose Your Career Goal</h3>
        <RadioGroup value={selectedGoal} onValueChange={setSelectedGoal}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {careerGoals.map((goal) => {
              const Icon = goal.icon;
              return (
                <div key={goal.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value={goal.id} id={goal.id} />
                  <div className="flex items-center space-x-3 flex-1">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <div>
                      <Label htmlFor={goal.id} className="font-medium cursor-pointer">
                        {goal.title}
                      </Label>
                      <p className="text-sm text-gray-600 font-light">{goal.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </RadioGroup>
      </Card>

      {selectedGoal && (
        <Card className="p-8 border border-gray-200 shadow-sm">
          <h3 className="text-2xl font-light text-gray-900 mb-6">Select Skill Areas to Assess</h3>
          <p className="text-gray-600 font-light mb-6">
            Choose specific areas you'd like to focus on, or leave empty to assess all areas comprehensively.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {skillAreas.map((area) => (
              <div key={area} className="flex items-center space-x-3">
                <Checkbox
                  id={area}
                  checked={selectedAreas.includes(area)}
                  onCheckedChange={(checked) => handleAreaToggle(area, checked as boolean)}
                />
                <Label htmlFor={area} className="font-light cursor-pointer">
                  {area}
                </Label>
              </div>
            ))}
          </div>
          
          <Button
            onClick={generateComprehensiveCriteria}
            disabled={isGenerating}
            className="bg-blue-600 text-white hover:bg-blue-700 mb-6"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating Assessment Criteria...
              </>
            ) : (
              'Generate Comprehensive Assessment Criteria'
            )}
          </Button>

          {generatedCriteria.length > 0 && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Generated Assessment Criteria:</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {generatedCriteria.map((criterion, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-light">{criterion}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      {(selectedGoal && (generatedCriteria.length > 0 || selectedAreas.length > 0)) && (
        <div className="text-center">
          <Button
            onClick={handleContinue}
            size="lg"
            className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
          >
            Continue to Assessment
          </Button>
        </div>
      )}
    </div>
  );
};

export default AssessmentSetup;
