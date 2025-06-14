
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Target, User, BookOpen, Sparkles, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Onboarding = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    currentRole: '',
    experienceLevel: '',
    location: '',
    education: '',
    
    // Career Goals
    targetRole: '',
    targetCompany: '',
    timeline: '',
    specificGoals: [] as string[],
    
    // Skills & Preferences
    currentSkills: [] as string[],
    interestedAreas: [] as string[],
    learningStyle: '',
    timeCommitment: '',
    budget: '',
  });

  const steps = [
    {
      title: 'Personal Information',
      description: 'Tell us about your current situation',
      icon: User,
    },
    {
      title: 'Career Goals',
      description: 'Where do you want to go?',
      icon: Target,
    },
    {
      title: 'Skills & Learning',
      description: 'How do you prefer to learn?',
      icon: BookOpen,
    },
    {
      title: 'Final Setup',
      description: 'Complete your profile',
      icon: Sparkles,
    }
  ];

  const skillOptions = [
    'JavaScript', 'Python', 'React', 'Node.js', 'Data Analysis', 
    'Machine Learning', 'System Design', 'Leadership', 'Project Management',
    'Public Speaking', 'Team Building', 'Strategic Planning'
  ];

  const careerGoalOptions = [
    'Land a job at a top tech company',
    'Get promoted to senior role',
    'Transition to tech industry',
    'Start my own company',
    'Become a team lead',
    'Master new technologies',
    'Increase salary by 50%+',
    'Work remotely',
    'Win a hackathon',
    'Publish research papers'
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skill)
        ? prev.currentSkills.filter(s => s !== skill)
        : [...prev.currentSkills, skill]
    }));
  };

  const handleGoalToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      specificGoals: prev.specificGoals.includes(goal)
        ? prev.specificGoals.filter(g => g !== goal)
        : [...prev.specificGoals, goal]
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      completeOnboarding();
      navigate('/dashboard');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            Welcome to CareerAI Pro
          </h1>
          <p className="text-xl text-gray-600">
            Let's personalize your career development journey
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-gray-900">Step {currentStep + 1} of {steps.length}</span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Steps Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-4">
            {steps.map((step, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              const IconComponent = step.icon;
              
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all
                    ${isActive ? 'border-black bg-black/20 text-black' : 
                      isCompleted ? 'border-black bg-black text-white' : 
                      'border-gray-200 bg-transparent text-gray-700'}
                  `}>
                    <IconComponent size={20} />
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-xs font-medium ${isActive ? 'text-black' : 'text-gray-600'}`}>
                      {step.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card className="p-8 border border-gray-200 shadow-sm">
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-light text-gray-900 mb-2">Tell us about yourself</h2>
                <p className="text-gray-600">This helps us understand your starting point</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="currentRole">Current Role</Label>
                  <Input
                    id="currentRole"
                    placeholder="e.g., Software Developer, Student"
                    value={formData.currentRole}
                    onChange={(e) => setFormData(prev => ({ ...prev, currentRole: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Experience Level</Label>
                  <Select value={formData.experienceLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, experienceLevel: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                      <SelectItem value="junior">Junior (2-4 years)</SelectItem>
                      <SelectItem value="mid">Mid Level (4-7 years)</SelectItem>
                      <SelectItem value="senior">Senior (7+ years)</SelectItem>
                      <SelectItem value="expert">Expert (10+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="City, Country"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label>Education</Label>
                  <Select value={formData.education} onValueChange={(value) => setFormData(prev => ({ ...prev, education: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your highest education" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high-school">High School</SelectItem>
                      <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                      <SelectItem value="master">Master's Degree</SelectItem>
                      <SelectItem value="phd">PhD</SelectItem>
                      <SelectItem value="bootcamp">Bootcamp/Certificate</SelectItem>
                      <SelectItem value="self-taught">Self-taught</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-light text-gray-900 mb-2">What are your career goals?</h2>
                <p className="text-gray-600">Define where you want to be in your career</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="targetRole">Target Role</Label>
                  <Input
                    id="targetRole"
                    placeholder="e.g., Senior Software Engineer, Product Manager"
                    value={formData.targetRole}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetRole: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="targetCompany">Dream Company (Optional)</Label>
                  <Input
                    id="targetCompany"
                    placeholder="e.g., Google, OpenAI, Microsoft"
                    value={formData.targetCompany}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetCompany: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label>Timeline</Label>
                  <Select value={formData.timeline} onValueChange={(value) => setFormData(prev => ({ ...prev, timeline: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="When do you want to achieve this?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3-months">3 months</SelectItem>
                      <SelectItem value="6-months">6 months</SelectItem>
                      <SelectItem value="1-year">1 year</SelectItem>
                      <SelectItem value="2-years">2 years</SelectItem>
                      <SelectItem value="flexible">I'm flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4">
                <Label>Specific Goals (Select all that apply)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {careerGoalOptions.map((goal) => (
                    <div
                      key={goal}
                      onClick={() => handleGoalToggle(goal)}
                      className={`
                        p-3 rounded-lg border cursor-pointer transition-all text-sm
                        ${formData.specificGoals.includes(goal)
                          ? 'border-black bg-black text-white'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }
                      `}
                    >
                      {goal}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-light text-gray-900 mb-2">Skills & Learning Preferences</h2>
                <p className="text-gray-600">Help us personalize your learning experience</p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Current Skills (Select all that apply)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {skillOptions.map((skill) => (
                      <Badge
                        key={skill}
                        variant={formData.currentSkills.includes(skill) ? "default" : "outline"}
                        className={`
                          cursor-pointer justify-center py-2 px-3 transition-all
                          ${formData.currentSkills.includes(skill)
                            ? 'bg-black text-white border-black'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                          }
                        `}
                        onClick={() => handleSkillToggle(skill)}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Learning Style</Label>
                    <Select value={formData.learningStyle} onValueChange={(value) => setFormData(prev => ({ ...prev, learningStyle: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="How do you learn best?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="visual">Visual (videos, diagrams)</SelectItem>
                        <SelectItem value="reading">Reading (articles, books)</SelectItem>
                        <SelectItem value="hands-on">Hands-on (projects, labs)</SelectItem>
                        <SelectItem value="mixed">Mixed approach</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Time Commitment</Label>
                    <Select value={formData.timeCommitment} onValueChange={(value) => setFormData(prev => ({ ...prev, timeCommitment: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Hours per week" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-5">1-5 hours/week</SelectItem>
                        <SelectItem value="5-10">5-10 hours/week</SelectItem>
                        <SelectItem value="10-20">10-20 hours/week</SelectItem>
                        <SelectItem value="20+">20+ hours/week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label>Learning Budget</Label>
                    <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Monthly learning budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="free">Free resources only</SelectItem>
                        <SelectItem value="low">$1-50/month</SelectItem>
                        <SelectItem value="medium">$50-200/month</SelectItem>
                        <SelectItem value="high">$200+/month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <CheckCircle className="w-16 h-16 text-black mx-auto mb-4" />
                <h2 className="text-2xl font-light text-gray-900 mb-2">You're all set!</h2>
                <p className="text-gray-600">Here's a summary of your profile</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-4 border border-gray-200">
                  <h3 className="font-medium mb-2 text-gray-900">Personal Info</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Name:</strong> {formData.fullName}</p>
                    <p><strong>Role:</strong> {formData.currentRole}</p>
                    <p><strong>Experience:</strong> {formData.experienceLevel}</p>
                    <p><strong>Location:</strong> {formData.location}</p>
                  </div>
                </Card>
                
                <Card className="p-4 border border-gray-200">
                  <h3 className="font-medium mb-2 text-gray-900">Career Goals</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Target Role:</strong> {formData.targetRole}</p>
                    <p><strong>Timeline:</strong> {formData.timeline}</p>
                    <p><strong>Goals:</strong> {formData.specificGoals.length} selected</p>
                  </div>
                </Card>
                
                <Card className="p-4 border border-gray-200">
                  <h3 className="font-medium mb-2 text-gray-900">Skills</h3>
                  <div className="flex flex-wrap gap-1">
                    {formData.currentSkills.slice(0, 5).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs border-gray-200">
                        {skill}
                      </Badge>
                    ))}
                    {formData.currentSkills.length > 5 && (
                      <Badge variant="outline" className="text-xs border-gray-200">
                        +{formData.currentSkills.length - 5} more
                      </Badge>
                    )}
                  </div>
                </Card>
                
                <Card className="p-4 border border-gray-200">
                  <h3 className="font-medium mb-2 text-gray-900">Preferences</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Learning Style:</strong> {formData.learningStyle}</p>
                    <p><strong>Time Commitment:</strong> {formData.timeCommitment}</p>
                    <p><strong>Budget:</strong> {formData.budget}</p>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button 
              variant="outline" 
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center border-gray-200"
            >
              <ArrowLeft size={16} className="mr-2" />
              Previous
            </Button>
            
            <Button 
              onClick={nextStep}
              className="bg-black text-white hover:bg-gray-800 flex items-center"
            >
              {currentStep === steps.length - 1 ? 'Complete Setup' : 'Continue'}
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
