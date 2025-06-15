
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2, Globe, Home, Briefcase, Brain, Sparkles, GraduationCap, Code, Trophy, Upload, Github, Clock, Heart, Zap, DollarSign, Compass } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import AskAIHelp from '@/components/common/AskAIHelp';

const Internships: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    country: '',
    highestEducation: '',
    college: '',
    expectedGraduation: '',
    preferredIndustry: '',
    preferredJobArea: '',
    preferredLocation: '',
    workPreference: '',
    openToRelocation: false,
    openToWeb3: false,
    openToAI: false,
    selectedSkills: [] as string[],
    customSkills: '',
    projects: '',
    achievements: '',
    hackathons: '',
    github: '',
    extracurriculars: '',
    specialCircumstances: '',
    hoursPerDay: '',
    willWorkProBono: '',
    openToOtherOpportunities: false,
    openToShortProjects: false,
    resume: null as File | null,
    projectsShowcase: null as File | null,
    coverLetter: '',
    termsAccepted: false
  });

  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingProjects, setUploadingProjects] = useState(false);

  const { toast } = useToast();

  const industries = [
    'Technology', 'Finance', 'Healthcare', 'Marketing', 'Design', 'Sales',
    'Engineering', 'Product Management', 'Data Science', 'Consulting',
    'Education', 'Non-profit', 'Media & Entertainment', 'Retail', 'E-commerce',
    'Gaming', 'Fintech', 'Biotech', 'Renewable Energy', 'Aerospace'
  ];

  const jobAreas = [
    'Software Development', 'Data Analysis', 'Marketing', 'Sales',
    'Product Management', 'UI/UX Design', 'Content Writing', 'Research',
    'Business Development', 'Operations', 'Finance', 'HR', 'Legal',
    'Quality Assurance', 'DevOps', 'Cybersecurity', 'Machine Learning'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'India', 'Singapore', 'Netherlands', 'Sweden',
    'Japan', 'South Korea', 'Brazil', 'Mexico', 'Spain', 'Italy'
  ];

  const educationLevels = [
    'High School', 'Associate Degree', 'Bachelor\'s Degree', 'Master\'s Degree',
    'PhD', 'Professional Certification', 'Bootcamp Graduate', 'Self-Taught'
  ];

  const availableSkills = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Angular', 'Vue.js',
    'TypeScript', 'Go', 'Rust', 'C++', 'C#', 'PHP', 'Ruby', 'Swift',
    'Kotlin', 'Flutter', 'React Native', 'AWS', 'Azure', 'Google Cloud',
    'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
    'GraphQL', 'REST API', 'Machine Learning', 'Data Science', 'AI/ML',
    'Blockchain', 'Web3', 'Figma', 'Adobe Creative Suite', 'Photoshop',
    'Digital Marketing', 'SEO', 'Content Writing', 'Social Media',
    'Project Management', 'Agile', 'Scrum', 'Leadership', 'Communication'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill]
    }));
  };

  const uploadFile = async (file: File, bucket: string, fileName: string) => {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      throw new Error(`Upload failed: ${error.message}`);
    }

    return data;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'resume' | 'projects') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === 'resume') {
      setUploadingResume(true);
    } else {
      setUploadingProjects(true);
    }

    try {
      const fileName = `${Date.now()}-${file.name}`;
      const bucket = type === 'resume' ? 'resumes' : 'project-showcases';
      
      await uploadFile(file, bucket, fileName);
      
      setFormData(prev => ({ 
        ...prev, 
        [type === 'resume' ? 'resume' : 'projectsShowcase']: file 
      }));

      toast({
        title: "File Uploaded",
        description: `${type === 'resume' ? 'Resume' : 'Project showcase'} uploaded successfully!`,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: `Failed to upload ${type}. Please try again.`,
        variant: "destructive"
      });
    } finally {
      if (type === 'resume') {
        setUploadingResume(false);
      } else {
        setUploadingProjects(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.termsAccepted) {
      toast({
        title: "Terms Required",
        description: "Please accept the terms and conditions to continue.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.resume) {
      toast({
        title: "Resume Required",
        description: "Please upload your resume to continue.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Application Submitted! 🎉",
      description: "We've received your internship application and will match you with relevant opportunities.",
      duration: 5000
    });

    // Reset form
    setFormData({
      fullName: '', email: '', phone: '', currentLocation: '', country: '',
      highestEducation: '', college: '', expectedGraduation: '',
      preferredIndustry: '', preferredJobArea: '', preferredLocation: '',
      workPreference: '', openToRelocation: false, openToWeb3: false,
      openToAI: false, selectedSkills: [], customSkills: '', projects: '',
      achievements: '', hackathons: '', github: '', extracurriculars: '',
      specialCircumstances: '', hoursPerDay: '', willWorkProBono: '',
      openToOtherOpportunities: false, openToShortProjects: false,
      resume: null, projectsShowcase: null, coverLetter: '', termsAccepted: false
    });
  };

  return (
    <div className="space-y-8">
      {/* Header with gradient background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 rounded-2xl p-8">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-100/20 to-teal-100/20"></div>
        <div className="relative text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
            Launch Your Career Journey
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join thousands of students and recent graduates who have found amazing internship opportunities. 
            Tell us about yourself and let us match you with the perfect companies.
          </p>
        </div>
      </div>

      {/* Motivational Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Gain Experience While Studying</h3>
          <p className="text-gray-600">
            Build real-world skills and experience that complement your academic learning. 
            Work on meaningful projects that enhance your resume and prepare you for your career.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-green-100 to-green-200 rounded-full flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Earn Extra Income</h3>
          <p className="text-gray-600">
            Turn your skills into earning opportunities. Many internships offer competitive compensation 
            to help support your studies and reduce financial stress.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
            <Compass className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Expand Your Horizons</h3>
          <p className="text-gray-600">
            Discover new industries, technologies, and career paths. Network with professionals 
            and explore opportunities you might never have considered before.
          </p>
        </div>
      </div>

      {/* Application Form with improved styling */}
      <Card className="p-8 bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              Internship Application
            </h2>
            <p className="text-gray-600">Tell us about yourself and your aspirations</p>
          </div>

          {/* Personal Information */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg">
                <Building2 className="w-5 h-5 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Personal Information</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="currentLocation" className="text-sm font-medium text-gray-700">Current City/Town *</Label>
                <Input
                  id="currentLocation"
                  value={formData.currentLocation}
                  onChange={(e) => handleInputChange('currentLocation', e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="country" className="text-sm font-medium text-gray-700">Country of Residence *</Label>
              <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Education Information */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Education Background</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="highestEducation" className="text-sm font-medium text-gray-700">Highest Education Degree *</Label>
                <Select value={formData.highestEducation} onValueChange={(value) => handleInputChange('highestEducation', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    {educationLevels.map(level => (
                      <SelectItem key={level} value={level}>{level}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="college" className="text-sm font-medium text-gray-700">College/University *</Label>
                <Input
                  id="college"
                  value={formData.college}
                  onChange={(e) => handleInputChange('college', e.target.value)}
                  className="mt-1"
                  placeholder="e.g., Harvard University"
                  required
                />
              </div>
              <div>
                <Label htmlFor="expectedGraduation" className="text-sm font-medium text-gray-700">Expected Year of Graduation *</Label>
                <Input
                  id="expectedGraduation"
                  value={formData.expectedGraduation}
                  onChange={(e) => handleInputChange('expectedGraduation', e.target.value)}
                  className="mt-1"
                  placeholder="e.g., 2025"
                  required
                />
              </div>
            </div>
          </div>

          {/* Career Preferences */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                <Briefcase className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Career Preferences</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="preferredIndustry" className="text-sm font-medium text-gray-700">Preferred Industry *</Label>
                <Select value={formData.preferredIndustry} onValueChange={(value) => handleInputChange('preferredIndustry', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map(industry => (
                      <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="preferredJobArea" className="text-sm font-medium text-gray-700">Preferred Job Area *</Label>
                <Select value={formData.preferredJobArea} onValueChange={(value) => handleInputChange('preferredJobArea', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select job area" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobAreas.map(area => (
                      <SelectItem key={area} value={area}>{area}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="preferredLocation" className="text-sm font-medium text-gray-700">Preferred Work Location</Label>
              <Input
                id="preferredLocation"
                value={formData.preferredLocation}
                onChange={(e) => handleInputChange('preferredLocation', e.target.value)}
                className="mt-1"
                placeholder="e.g., New York, San Francisco, London"
              />
            </div>

            <div>
              <Label htmlFor="workPreference" className="text-sm font-medium text-gray-700">Work Preference *</Label>
              <Select value={formData.workPreference} onValueChange={(value) => handleInputChange('workPreference', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select work preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Work from Home</SelectItem>
                  <SelectItem value="office">In-Office</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
                <Code className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Skills & Expertise</h3>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 mb-3 block">Select Your Skills</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {availableSkills.map(skill => (
                  <div
                    key={skill}
                    onClick={() => handleSkillToggle(skill)}
                    className={`cursor-pointer p-3 rounded-lg border-2 transition-all text-center text-sm font-medium ${
                      formData.selectedSkills.includes(skill)
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="customSkills" className="text-sm font-medium text-gray-700">Additional Skills (Something Else)</Label>
              <Input
                id="customSkills"
                value={formData.customSkills}
                onChange={(e) => handleInputChange('customSkills', e.target.value)}
                className="mt-1"
                placeholder="Enter any additional skills separated by commas"
              />
            </div>
          </div>

          {/* Experience & Achievements */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
                <Trophy className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Experience & Achievements</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="projects" className="text-sm font-medium text-gray-700">Projects</Label>
                <Textarea
                  id="projects"
                  value={formData.projects}
                  onChange={(e) => handleInputChange('projects', e.target.value)}
                  className="mt-1"
                  placeholder="Describe your significant projects..."
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="achievements" className="text-sm font-medium text-gray-700">Achievements</Label>
                <Textarea
                  id="achievements"
                  value={formData.achievements}
                  onChange={(e) => handleInputChange('achievements', e.target.value)}
                  className="mt-1"
                  placeholder="List your achievements and awards..."
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="hackathons" className="text-sm font-medium text-gray-700">Hackathons</Label>
                <Textarea
                  id="hackathons"
                  value={formData.hackathons}
                  onChange={(e) => handleInputChange('hackathons', e.target.value)}
                  className="mt-1"
                  placeholder="Hackathons you've participated in..."
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="extracurriculars" className="text-sm font-medium text-gray-700">Extra-curriculars</Label>
                <Textarea
                  id="extracurriculars"
                  value={formData.extracurriculars}
                  onChange={(e) => handleInputChange('extracurriculars', e.target.value)}
                  className="mt-1"
                  placeholder="Clubs, societies, volunteer work..."
                  rows={3}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="github" className="text-sm font-medium text-gray-700 flex items-center">
                <Github className="w-4 h-4 mr-2" />
                GitHub Profile
              </Label>
              <Input
                id="github"
                value={formData.github}
                onChange={(e) => handleInputChange('github', e.target.value)}
                className="mt-1"
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>

          {/* Availability & Preferences */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Availability & Commitment</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="hoursPerDay" className="text-sm font-medium text-gray-700">Hours per day you can commit *</Label>
                <Select value={formData.hoursPerDay} onValueChange={(value) => handleInputChange('hoursPerDay', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select hours" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2-4">2-4 hours</SelectItem>
                    <SelectItem value="4-6">4-6 hours</SelectItem>
                    <SelectItem value="6-8">6-8 hours</SelectItem>
                    <SelectItem value="8+">8+ hours (Full-time)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="willWorkProBono" className="text-sm font-medium text-gray-700">Willing to work pro-bono for a limited period? *</Label>
                <Select value={formData.willWorkProBono} onValueChange={(value) => handleInputChange('willWorkProBono', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes, for learning experience</SelectItem>
                    <SelectItem value="no">No, I need compensation</SelectItem>
                    <SelectItem value="depends">Depends on the opportunity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="specialCircumstances" className="text-sm font-medium text-gray-700">Any special circumstances</Label>
              <Textarea
                id="specialCircumstances"
                value={formData.specialCircumstances}
                onChange={(e) => handleInputChange('specialCircumstances', e.target.value)}
                className="mt-1"
                placeholder="Any special needs, visa requirements, or other circumstances..."
                rows={3}
              />
            </div>
          </div>

          {/* Checkboxes for preferences */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="openToRelocation"
                checked={formData.openToRelocation}
                onCheckedChange={(checked) => handleInputChange('openToRelocation', checked)}
              />
              <Label htmlFor="openToRelocation" className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                Open to relocation
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="openToWeb3"
                checked={formData.openToWeb3}
                onCheckedChange={(checked) => handleInputChange('openToWeb3', checked)}
              />
              <Label htmlFor="openToWeb3" className="flex items-center text-sm">
                <Globe className="w-4 h-4 mr-1" />
                Open to Web3/Blockchain opportunities
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="openToAI"
                checked={formData.openToAI}
                onCheckedChange={(checked) => handleInputChange('openToAI', checked)}
              />
              <Label htmlFor="openToAI" className="flex items-center text-sm">
                <Brain className="w-4 h-4 mr-1" />
                Open to AI/Machine Learning opportunities
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="openToOtherOpportunities"
                checked={formData.openToOtherOpportunities}
                onCheckedChange={(checked) => handleInputChange('openToOtherOpportunities', checked)}
              />
              <Label htmlFor="openToOtherOpportunities" className="flex items-center text-sm">
                <Zap className="w-4 h-4 mr-1" />
                Open to opportunities outside of stated preferences
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="openToShortProjects"
                checked={formData.openToShortProjects}
                onCheckedChange={(checked) => handleInputChange('openToShortProjects', checked)}
              />
              <Label htmlFor="openToShortProjects" className="flex items-center text-sm">
                <Clock className="w-4 h-4 mr-1" />
                Open to short projects (1-3 months)
              </Label>
            </div>
          </div>

          {/* File Uploads */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg">
                <Upload className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Documents & Portfolio</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="resume" className="text-sm font-medium text-gray-700">Upload Resume *</Label>
                <div className="mt-1">
                  <Input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileUpload(e, 'resume')}
                    disabled={uploadingResume}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100"
                  />
                  {uploadingResume && <p className="text-sm text-cyan-600 mt-1">Uploading...</p>}
                  {formData.resume && <p className="text-sm text-green-600 mt-1">✓ Resume uploaded</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="projectsShowcase" className="text-sm font-medium text-gray-700">Projects Showcase</Label>
                <div className="mt-1">
                  <Input
                    id="projectsShowcase"
                    type="file"
                    accept=".pdf,.doc,.docx,.zip"
                    onChange={(e) => handleFileUpload(e, 'projects')}
                    disabled={uploadingProjects}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                  />
                  {uploadingProjects && <p className="text-sm text-teal-600 mt-1">Uploading...</p>}
                  {formData.projectsShowcase && <p className="text-sm text-green-600 mt-1">✓ Projects showcase uploaded</p>}
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="coverLetter" className="text-sm font-medium text-gray-700">Cover Letter (Optional)</Label>
              <Textarea
                id="coverLetter"
                value={formData.coverLetter}
                onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                className="mt-1"
                placeholder="Tell us why you're interested in internships and what you hope to achieve..."
                rows={4}
              />
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="space-y-4">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="termsAccepted"
                checked={formData.termsAccepted}
                onCheckedChange={(checked) => handleInputChange('termsAccepted', checked)}
                required
              />
              <Label htmlFor="termsAccepted" className="text-sm leading-relaxed">
                I agree to the Terms and Conditions and Privacy Policy. I consent to sharing my information 
                with Your Talent and partner companies for internship matching purposes. *
              </Label>
            </div>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white font-semibold py-4 text-lg"
          >
            Submit Application 🚀
          </Button>
        </form>
      </Card>

      {/* AI Help Section */}
      <AskAIHelp />
    </div>
  );
};

export default Internships;
