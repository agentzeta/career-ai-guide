
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Briefcase, Building, Trophy, ChevronRight } from 'lucide-react';

interface AssessmentSetupProps {
  onSetupComplete: (criteria: string[]) => void;
}

const AssessmentSetup: React.FC<AssessmentSetupProps> = ({ onSetupComplete }) => {
  const [assessmentType, setAssessmentType] = useState<string>('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');
  const [position, setPosition] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');
  const [generatedCriteria, setGeneratedCriteria] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const assessmentTypes = [
    {
      id: 'job',
      label: 'Job at a Company',
      description: 'Assess skills for a specific role',
      icon: Briefcase
    },
    {
      id: 'career',
      label: 'Career in Industry',
      description: 'Evaluate for industry readiness',
      icon: Building
    },
    {
      id: 'position',
      label: 'Position of Repute',
      description: 'Assess for prestigious roles/boards',
      icon: Trophy
    }
  ];

  const generateSkillCriteria = async () => {
    setIsGenerating(true);
    
    // Mock AI generation - replace with actual AI call
    let criteria: string[] = [];
    
    if (assessmentType === 'job') {
      criteria = [
        'Technical Proficiency',
        'Problem Solving',
        'Communication Skills',
        'Team Collaboration',
        'Leadership Potential'
      ];
    } else if (assessmentType === 'career') {
      criteria = [
        'Industry Knowledge',
        'Strategic Thinking',
        'Adaptability',
        'Professional Network',
        'Market Awareness'
      ];
    } else if (assessmentType === 'position') {
      criteria = [
        'Executive Presence',
        'Public Speaking',
        'Conflict Resolution',
        'Stakeholder Management',
        'Visionary Leadership'
      ];
    }
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedCriteria(criteria);
    setIsGenerating(false);
  };

  const handleSubmit = () => {
    if (generatedCriteria.length > 0) {
      onSetupComplete(generatedCriteria);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto p-8 border border-gray-200 shadow-sm">
      <div className="mb-8">
        <h2 className="text-2xl font-light text-gray-900 mb-4">Customize Your Assessment</h2>
        <p className="text-gray-600 font-light">
          Tell us what you'd like to be assessed for, and we'll create personalized evaluation criteria.
        </p>
      </div>

      {!generatedCriteria.length ? (
        <div className="space-y-6">
          <div>
            <Label className="text-base font-medium text-gray-900 mb-4 block">
              What type of assessment would you like?
            </Label>
            <RadioGroup value={assessmentType} onValueChange={setAssessmentType}>
              {assessmentTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <div key={type.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value={type.id} id={type.id} />
                    <Icon className="text-gray-600" size={20} />
                    <div className="flex-1">
                      <Label htmlFor={type.id} className="font-medium text-gray-900 cursor-pointer">
                        {type.label}
                      </Label>
                      <p className="text-sm text-gray-600 font-light">{type.description}</p>
                    </div>
                  </div>
                );
              })}
            </RadioGroup>
          </div>

          {assessmentType === 'job' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="jobTitle" className="font-medium text-gray-900">Job Title</Label>
                <Input
                  id="jobTitle"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="company" className="font-medium text-gray-900">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Google, Microsoft"
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {assessmentType === 'career' && (
            <div>
              <Label htmlFor="industry" className="font-medium text-gray-900">Industry</Label>
              <Input
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g., Technology, Healthcare, Finance"
                className="mt-1"
              />
            </div>
          )}

          {assessmentType === 'position' && (
            <div>
              <Label htmlFor="position" className="font-medium text-gray-900">Position/Role</Label>
              <Input
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g., Board Member, CEO, Open Source Contributor"
                className="mt-1"
              />
            </div>
          )}

          <div>
            <Label htmlFor="context" className="font-medium text-gray-900">Additional Context (Optional)</Label>
            <Textarea
              id="context"
              value={additionalContext}
              onChange={(e) => setAdditionalContext(e.target.value)}
              placeholder="Any specific skills or areas you'd like to focus on..."
              className="mt-1"
              rows={3}
            />
          </div>

          <Button
            onClick={generateSkillCriteria}
            disabled={!assessmentType || isGenerating}
            className="w-full bg-black text-white hover:bg-gray-800"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Generating Assessment Criteria...
              </>
            ) : (
              <>
                Generate Assessment Criteria
                <ChevronRight size={16} className="ml-2" />
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Proposed Assessment Criteria</h3>
            <p className="text-gray-600 font-light mb-4">
              Based on your inputs, we'll assess you on the following key areas:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {generatedCriteria.map((criterion, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="p-3 text-sm font-medium border-gray-300 text-gray-900 justify-start"
                >
                  {criterion}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setGeneratedCriteria([])}
              className="border-gray-300"
            >
              Modify
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-black text-white hover:bg-gray-800"
            >
              Start Assessment
              <ChevronRight size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AssessmentSetup;
