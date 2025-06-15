
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Brain, CheckCircle, Clock, DollarSign, Target, Sparkles } from 'lucide-react';
import MultiAgentCurriculumGenerator from './MultiAgentCurriculumGenerator';

interface CourseCurriculumGeneratorProps {
  onCurriculumGenerated?: (curriculum: any) => void;
}

const CourseCurriculumGenerator = ({ onCurriculumGenerated }: CourseCurriculumGeneratorProps) => {
  const [step, setStep] = useState<'input' | 'preview' | 'multi-agent' | 'approved'>('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCurriculum, setGeneratedCurriculum] = useState<any>(null);
  const [curriculumMode, setCurriculumMode] = useState<'skill-gap' | 'custom'>('skill-gap');
  
  // Form inputs
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [formats, setFormats] = useState<string[]>([]);
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const platformOptions = [
    'Coursera', 'edX', 'Udemy', 'Khan Academy', 'Pluralsight', 
    'LinkedIn Learning', 'Skillshare', 'MasterClass', 'FreeCodeCamp', 'Codecademy'
  ];

  const formatOptions = [
    'Video Courses', 'Interactive Labs', 'Reading Materials', 'Practice Projects',
    'Quizzes & Assessments', 'Live Sessions', 'Peer Learning', 'Mentorship'
  ];

  const handlePlatformChange = (platform: string, checked: boolean) => {
    if (checked) {
      setPlatforms([...platforms, platform]);
    } else {
      setPlatforms(platforms.filter(p => p !== platform));
    }
  };

  const handleFormatChange = (format: string, checked: boolean) => {
    if (checked) {
      setFormats([...formats, format]);
    } else {
      setFormats(formats.filter(f => f !== format));
    }
  };

  const generateCurriculum = async () => {
    if (curriculumMode === 'custom' && !topic.trim()) return;

    setIsGenerating(true);
    
    try {
      const preferences = {
        topic: curriculumMode === 'skill-gap' ? 'Based on your skill gap analysis' : topic,
        duration: duration || 'flexible',
        budget: budget || 'any',
        platforms: platforms.length > 0 ? platforms : 'any',
        formats: formats.length > 0 ? formats : 'any',
        additionalRequirements
      };

      const promptText = curriculumMode === 'skill-gap' 
        ? 'Create a comprehensive course curriculum based on identified skill gaps and learning path for full-stack development. Include specific modules, learning objectives, and recommended resources.'
        : `Create a comprehensive course curriculum for: ${topic}. Include specific modules, learning objectives, duration estimates, and recommended resources.`;

      // Use OpenRouter API for curriculum generation
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer sk-or-v1-c5d1c6e8f3a4b2d9e7f1a8c3b6d4e9f2a7c1b5d8e3f6a9c2b7d1e4f8a3c6b9d2e5f1a4c7b3d6e9f2',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          messages: [
            {
              role: 'user',
              content: `${promptText}\n\nPreferences:\n- Duration: ${preferences.duration}\n- Budget: ${preferences.budget}\n- Platforms: ${Array.isArray(preferences.platforms) ? preferences.platforms.join(', ') : preferences.platforms}\n- Formats: ${Array.isArray(preferences.formats) ? preferences.formats.join(', ') : preferences.formats}\n- Additional Requirements: ${preferences.additionalRequirements || 'None'}`
            }
          ],
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (response.ok) {
        const data = await response.json();
        const curriculumContent = data.choices[0]?.message?.content || 'Unable to generate curriculum at this time.';
        
        const curriculumData = {
          topic: curriculumMode === 'skill-gap' ? 'Skill Gap Based Learning Path' : topic,
          preferences,
          content: curriculumContent,
          generatedAt: new Date().toISOString()
        };
        
        setGeneratedCurriculum(curriculumData);
        setStep('preview');
      } else {
        throw new Error('Failed to generate curriculum');
      }
    } catch (error) {
      console.error('Error generating curriculum:', error);
      
      // Fallback curriculum content
      const fallbackContent = `
**Course Curriculum: ${curriculumMode === 'skill-gap' ? 'Skill Gap Based Learning Path' : topic}**

**Module 1: Foundation (Weeks 1-2)**
- Core concepts and fundamentals
- Setting up development environment
- Basic principles and best practices

**Module 2: Intermediate Skills (Weeks 3-6)**
- Practical applications
- Hands-on projects
- Industry-standard tools and techniques

**Module 3: Advanced Topics (Weeks 7-10)**
- Complex problem-solving
- Real-world scenarios
- Portfolio development

**Module 4: Specialization (Weeks 11-12)**
- Advanced topics specific to your goals
- Capstone project
- Career preparation

**Recommended Resources:**
- Online courses from top platforms
- Practice projects and exercises
- Community engagement and networking
- Continuous learning resources

**Assessment Methods:**
- Weekly quizzes and assignments
- Practical projects
- Peer reviews
- Final portfolio presentation
      `;

      const curriculumData = {
        topic: curriculumMode === 'skill-gap' ? 'Skill Gap Based Learning Path' : topic,
        preferences: {
          topic: curriculumMode === 'skill-gap' ? 'Based on your skill gap analysis' : topic,
          duration: duration || 'flexible',
          budget: budget || 'any',
          platforms: platforms.length > 0 ? platforms : 'any',
          formats: formats.length > 0 ? formats : 'any',
          additionalRequirements
        },
        content: fallbackContent,
        generatedAt: new Date().toISOString()
      };
      
      setGeneratedCurriculum(curriculumData);
      setStep('preview');
    } finally {
      setIsGenerating(false);
    }
  };

  const startMultiAgentWorkflow = () => {
    setStep('multi-agent');
  };

  const handleMultiAgentComplete = (fullCourse: any) => {
    setStep('approved');
    if (onCurriculumGenerated) {
      onCurriculumGenerated(fullCourse);
    }
  };

  const startOver = () => {
    setStep('input');
    setGeneratedCurriculum(null);
    setTopic('');
    setDuration('');
    setBudget('');
    setPlatforms([]);
    setFormats([]);
    setAdditionalRequirements('');
    setCurriculumMode('skill-gap');
  };

  if (step === 'multi-agent') {
    return (
      <MultiAgentCurriculumGenerator 
        curriculum={generatedCurriculum}
        onComplete={handleMultiAgentComplete}
      />
    );
  }

  if (step === 'approved') {
    return (
      <Card className="p-8 bg-emerald-50 border-emerald-200 shadow-sm">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-2xl font-light text-emerald-900">Full Course Ready!</h3>
          <p className="text-emerald-700 font-light">Your complete course curriculum and content has been generated with multi-agent collaboration.</p>
          <Button onClick={startOver} variant="outline" className="border-emerald-300 text-emerald-700 hover:bg-emerald-100">
            Generate Another Course
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'preview' && generatedCurriculum) {
    return (
      <Card className="p-8 space-y-6 shadow-sm border-slate-200">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-light text-slate-900">Generated Course Curriculum</h3>
            <p className="text-slate-600 font-light">Review and proceed with multi-agent enhancement</p>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 className="font-medium text-slate-900 mb-3">Course Topic: {generatedCurriculum.topic}</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-blue-500" />
              <span className="text-slate-700">Duration: {generatedCurriculum.preferences.duration}</span>
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <span className="text-slate-700">Budget: {generatedCurriculum.preferences.budget}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 max-h-96 overflow-y-auto">
          <div className="prose prose-slate max-w-none">
            <div className="whitespace-pre-line text-slate-700 leading-relaxed text-sm">
              {generatedCurriculum.content}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button onClick={startMultiAgentWorkflow} className="bg-blue-500 hover:bg-blue-600 text-white flex-1">
            <Brain className="w-4 h-4 mr-2" />
            Enhance with Multi-Agent Workflow
          </Button>
          <Button onClick={startOver} variant="outline" className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50">
            Start Over
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 space-y-8 shadow-sm border-slate-200">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-light text-slate-900">AI Course Curriculum Generator</h3>
          <p className="text-slate-600 font-light">Generate a personalized learning curriculum with AI</p>
        </div>
      </div>

      {/* Curriculum Mode Selection */}
      <div className="space-y-4">
        <Label className="text-base font-medium text-slate-900">Choose your curriculum type</Label>
        <div className="grid md:grid-cols-2 gap-4">
          <Card 
            className={`p-6 cursor-pointer transition-all border-2 ${
              curriculumMode === 'skill-gap' 
                ? 'border-purple-300 bg-purple-50' 
                : 'border-slate-200 hover:border-slate-300'
            }`}
            onClick={() => setCurriculumMode('skill-gap')}
          >
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-6 h-6 text-purple-600" />
              <h4 className="font-medium text-slate-900">Based on My Skill Gap</h4>
            </div>
            <p className="text-sm text-slate-600">Generate curriculum based on your assessment results and identified skill gaps</p>
          </Card>
          
          <Card 
            className={`p-6 cursor-pointer transition-all border-2 ${
              curriculumMode === 'custom' 
                ? 'border-indigo-300 bg-indigo-50' 
                : 'border-slate-200 hover:border-slate-300'
            }`}
            onClick={() => setCurriculumMode('custom')}
          >
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-6 h-6 text-indigo-600" />
              <h4 className="font-medium text-slate-900">Custom Topic</h4>
            </div>
            <p className="text-sm text-slate-600">Choose any topic you want to learn about</p>
          </Card>
        </div>
      </div>

      <div className="space-y-6">
        {curriculumMode === 'custom' && (
          <div>
            <Label htmlFor="topic" className="text-base font-medium text-slate-900">What would you like to learn?</Label>
            <Input
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Machine Learning, Web Development, Data Science..."
              className="mt-2 border-slate-300 focus:border-slate-500"
            />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="duration" className="text-base font-medium text-slate-900">Time Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="mt-2 border-slate-300 focus:border-slate-500">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-2 weeks">1-2 weeks</SelectItem>
                <SelectItem value="1 month">1 month</SelectItem>
                <SelectItem value="2-3 months">2-3 months</SelectItem>
                <SelectItem value="6 months">6 months</SelectItem>
                <SelectItem value="1 year">1 year</SelectItem>
                <SelectItem value="flexible">Flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="budget" className="text-base font-medium text-slate-900">Budget Constraints</Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="mt-2 border-slate-300 focus:border-slate-500">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">Free only</SelectItem>
                <SelectItem value="under-100">Under $100</SelectItem>
                <SelectItem value="under-500">Under $500</SelectItem>
                <SelectItem value="under-1000">Under $1000</SelectItem>
                <SelectItem value="flexible">No budget constraints</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label>Preferred Platforms (optional)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
            {platformOptions.map((platform) => (
              <div key={platform} className="flex items-center space-x-2">
                <Checkbox
                  id={platform}
                  checked={platforms.includes(platform)}
                  onCheckedChange={(checked) => handlePlatformChange(platform, checked as boolean)}
                />
                <Label htmlFor={platform} className="text-sm">{platform}</Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label>Preferred Learning Formats (optional)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
            {formatOptions.map((format) => (
              <div key={format} className="flex items-center space-x-2">
                <Checkbox
                  id={format}
                  checked={formats.includes(format)}
                  onCheckedChange={(checked) => handleFormatChange(format, checked as boolean)}
                />
                <Label htmlFor={format} className="text-sm">{format}</Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor="requirements" className="text-base font-medium text-slate-900">Additional Requirements (optional)</Label>
          <Textarea
            id="requirements"
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            placeholder="Any specific requirements, learning style preferences, or constraints..."
            className="mt-2 border-slate-300 focus:border-slate-500"
          />
        </div>
      </div>

      <Button 
        onClick={generateCurriculum}
        disabled={isGenerating || (curriculumMode === 'custom' && !topic.trim())}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Generating Curriculum...
          </>
        ) : (
          <>
            <Brain className="w-4 h-4 mr-2" />
            Generate Course Curriculum
          </>
        )}
      </Button>
    </Card>
  );
};

export default CourseCurriculumGenerator;
