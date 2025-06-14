
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sparkles, Target, Clock, BookOpen } from 'lucide-react';
import TellUsMoreField from '@/components/ui/tell-us-more-field';

const CurriculumBuilder = () => {
  const [formData, setFormData] = useState({
    targetRole: '',
    currentLevel: '',
    timeframe: '',
    hoursPerWeek: '',
    focusAreas: [] as string[],
    learningStyle: '',
    additionalContext: ''
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleFocusArea = (area: string) => {
    setFormData(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(area)
        ? prev.focusAreas.filter(item => item !== area)
        : [...prev.focusAreas, area]
    }));
  };

  const focusAreas = [
    'Frontend Development',
    'Backend Development', 
    'Full-Stack Development',
    'Data Science',
    'Machine Learning',
    'DevOps',
    'Cloud Computing',
    'Mobile Development',
    'UI/UX Design',
    'Product Management',
    'Digital Marketing',
    'Cybersecurity'
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-light text-gray-900 mb-4">
          AI-Powered Curriculum Builder
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Tell us about your goals and we'll create a personalized learning path tailored just for you
        </p>
      </div>

      <Card className="p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-0 shadow-lg">
        <div className="space-y-8">
          {/* Target Role */}
          <div>
            <Label htmlFor="targetRole" className="text-base font-medium flex items-center mb-3">
              <Target className="w-5 h-5 text-purple-600 mr-2" />
              What role are you aiming for?
            </Label>
            <Input
              id="targetRole"
              value={formData.targetRole}
              onChange={(e) => updateFormData('targetRole', e.target.value)}
              placeholder="e.g., Senior Full-Stack Developer, Data Scientist, Product Manager"
              className="border-purple-200 focus:border-purple-400 focus:ring-purple-200 bg-white/80"
            />
          </div>

          {/* Current Level */}
          <div>
            <Label className="text-base font-medium mb-3 block">
              What's your current experience level?
            </Label>
            <RadioGroup
              value={formData.currentLevel}
              onValueChange={(value) => updateFormData('currentLevel', value)}
              className="grid grid-cols-2 gap-4"
            >
              {['Beginner (0-1 years)', 'Intermediate (2-4 years)', 'Advanced (5+ years)', 'Expert (10+ years)'].map((level) => (
                <div key={level} className="flex items-center space-x-2 bg-white/60 p-3 rounded-lg border border-purple-100">
                  <RadioGroupItem value={level} id={level} />
                  <Label htmlFor={level} className="text-sm font-medium">{level}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Timeframe */}
          <div>
            <Label className="text-base font-medium flex items-center mb-3">
              <Clock className="w-5 h-5 text-blue-600 mr-2" />
              When do you want to achieve your goal?
            </Label>
            <RadioGroup
              value={formData.timeframe}
              onValueChange={(value) => updateFormData('timeframe', value)}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {['3 months', '6 months', '1 year', '2+ years'].map((time) => (
                <div key={time} className="flex items-center space-x-2 bg-white/60 p-3 rounded-lg border border-blue-100">
                  <RadioGroupItem value={time} id={time} />
                  <Label htmlFor={time} className="text-sm font-medium">{time}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Time Commitment */}
          <div>
            <Label className="text-base font-medium mb-3 block">
              How many hours per week can you dedicate to learning?
            </Label>
            <RadioGroup
              value={formData.hoursPerWeek}
              onValueChange={(value) => updateFormData('hoursPerWeek', value)}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {['1-2 hours', '3-5 hours', '6-10 hours', '10+ hours'].map((hours) => (
                <div key={hours} className="flex items-center space-x-2 bg-white/60 p-3 rounded-lg border border-green-100">
                  <RadioGroupItem value={hours} id={hours} />
                  <Label htmlFor={hours} className="text-sm font-medium">{hours}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Focus Areas */}
          <div>
            <Label className="text-base font-medium flex items-center mb-3">
              <BookOpen className="w-5 h-5 text-green-600 mr-2" />
              What areas would you like to focus on? (Select all that apply)
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {focusAreas.map((area) => (
                <div key={area} className="flex items-center space-x-2 bg-white/60 p-3 rounded-lg border border-pink-100">
                  <Checkbox
                    id={area}
                    checked={formData.focusAreas.includes(area)}
                    onCheckedChange={() => toggleFocusArea(area)}
                  />
                  <Label htmlFor={area} className="text-sm font-medium">{area}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Style */}
          <div>
            <Label className="text-base font-medium mb-3 block">
              What's your preferred learning style?
            </Label>
            <RadioGroup
              value={formData.learningStyle}
              onValueChange={(value) => updateFormData('learningStyle', value)}
              className="grid grid-cols-2 gap-4"
            >
              {['Video-based courses', 'Interactive coding', 'Reading & documentation', 'Project-based learning'].map((style) => (
                <div key={style} className="flex items-center space-x-2 bg-white/60 p-3 rounded-lg border border-orange-100">
                  <RadioGroupItem value={style} id={style} />
                  <Label htmlFor={style} className="text-sm font-medium">{style}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Tell us more field */}
          <TellUsMoreField
            label="Tell us more about your learning goals"
            placeholder="Share any specific challenges you're facing, particular technologies you want to learn, or additional context that would help us create the perfect learning path for you..."
            value={formData.additionalContext}
            onChange={(value) => updateFormData('additionalContext', value)}
          />

          {/* Generate Button */}
          <div className="text-center pt-6">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Generate My Learning Path
            </Button>
            <p className="text-sm text-gray-500 mt-3">
              This will create a personalized curriculum based on your responses
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CurriculumBuilder;
