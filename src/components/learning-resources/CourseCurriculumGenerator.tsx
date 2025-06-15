
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Brain, CheckCircle, Clock, DollarSign, Monitor, BookOpen } from 'lucide-react';
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';

interface CourseCurriculumGeneratorProps {
  onCurriculumGenerated?: (curriculum: any) => void;
}

const CourseCurriculumGenerator = ({ onCurriculumGenerated }: CourseCurriculumGeneratorProps) => {
  const [step, setStep] = useState<'input' | 'preview' | 'approved'>('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCurriculum, setGeneratedCurriculum] = useState<any>(null);
  
  // Form inputs
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [formats, setFormats] = useState<string[]>([]);
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const { curateResources, loading } = useAIOrchestrator();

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
    if (!topic.trim()) return;

    setIsGenerating(true);
    
    try {
      const preferences = {
        topic,
        duration: duration || 'flexible',
        budget: budget || 'any',
        platforms: platforms.length > 0 ? platforms : 'any',
        formats: formats.length > 0 ? formats : 'any',
        additionalRequirements
      };

      const result = await curateResources(
        `Comprehensive course curriculum for: ${topic}`,
        'beginner to intermediate',
        preferences
      );

      if (result.resources) {
        const curriculumData = {
          topic,
          preferences,
          content: result.resources,
          generatedAt: new Date().toISOString()
        };
        
        setGeneratedCurriculum(curriculumData);
        setStep('preview');
      }
    } catch (error) {
      console.error('Error generating curriculum:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const approveCurriculum = () => {
    setStep('approved');
    if (onCurriculumGenerated) {
      onCurriculumGenerated(generatedCurriculum);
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
  };

  if (step === 'approved') {
    return (
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-green-900">Curriculum Approved!</h3>
          <p className="text-green-700">Your personalized course curriculum has been generated and approved.</p>
          <Button onClick={startOver} variant="outline" className="border-green-300 text-green-700 hover:bg-green-100">
            Generate Another Curriculum
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'preview' && generatedCurriculum) {
    return (
      <Card className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-8 h-8 text-purple-600" />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Generated Course Curriculum</h3>
            <p className="text-gray-600">Review and approve your personalized learning plan</p>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Course Topic: {generatedCurriculum.topic}</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>Duration: {generatedCurriculum.preferences.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-500" />
              <span>Budget: {generatedCurriculum.preferences.budget}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-4 max-h-96 overflow-y-auto">
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-line text-gray-700">
              {generatedCurriculum.content}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button onClick={approveCurriculum} className="bg-green-600 hover:bg-green-700 flex-1">
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve Curriculum
          </Button>
          <Button onClick={startOver} variant="outline" className="flex-1">
            Start Over
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <Brain className="w-8 h-8 text-purple-600" />
        <div>
          <h3 className="text-xl font-semibold text-gray-900">AI Course Curriculum Generator</h3>
          <p className="text-gray-600">Generate a personalized learning curriculum with AI</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="topic">What would you like to learn?</Label>
          <Input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Machine Learning, Web Development, Data Science..."
            className="mt-1"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="duration">Time Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="mt-1">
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
            <Label htmlFor="budget">Budget Constraints</Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="mt-1">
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
          <Label htmlFor="requirements">Additional Requirements (optional)</Label>
          <Textarea
            id="requirements"
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            placeholder="Any specific requirements, learning style preferences, or constraints..."
            className="mt-1"
          />
        </div>
      </div>

      <Button 
        onClick={generateCurriculum}
        disabled={!topic.trim() || isGenerating || loading}
        className="w-full bg-purple-600 hover:bg-purple-700"
      >
        {isGenerating || loading ? (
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
