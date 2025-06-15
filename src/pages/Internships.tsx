
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Building2, Globe, Home, Briefcase, Brain, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AskAIHelp from '@/components/common/AskAIHelp';

const Internships: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    country: '',
    preferredIndustry: '',
    preferredJobArea: '',
    preferredLocation: '',
    workPreference: '',
    openToRelocation: false,
    openToWeb3: false,
    openToAI: false,
    resume: null as File | null,
    coverLetter: '',
    termsAccepted: false
  });

  const { toast } = useToast();

  const industries = [
    'Technology', 'Finance', 'Healthcare', 'Marketing', 'Design', 'Sales',
    'Engineering', 'Product Management', 'Data Science', 'Consulting',
    'Education', 'Non-profit', 'Media & Entertainment', 'Retail'
  ];

  const jobAreas = [
    'Software Development', 'Data Analysis', 'Marketing', 'Sales',
    'Product Management', 'UI/UX Design', 'Content Writing', 'Research',
    'Business Development', 'Operations', 'Finance', 'HR', 'Legal'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'India', 'Singapore', 'Netherlands', 'Sweden'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, resume: file }));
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

    // Simulate form submission
    toast({
      title: "Application Submitted!",
      description: "We've received your internship application and will match you with relevant opportunities.",
      duration: 5000
    });

    // Reset form
    setFormData({
      fullName: '', email: '', phone: '', currentLocation: '', country: '',
      preferredIndustry: '', preferredJobArea: '', preferredLocation: '',
      workPreference: '', openToRelocation: false, openToWeb3: false,
      openToAI: false, resume: null, coverLetter: '', termsAccepted: false
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Find Your Perfect Internship</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Join thousands of students and recent graduates who have found amazing internship opportunities. 
          Fill out your preferences and let us match you with the best companies.
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-cyan-600">5,000+</div>
          <div className="text-sm text-gray-600">Active Internships</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-cyan-600">2,500+</div>
          <div className="text-sm text-gray-600">Partner Companies</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-cyan-600">85%</div>
          <div className="text-sm text-gray-600">Match Success Rate</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-cyan-600">72%</div>
          <div className="text-sm text-gray-600">Convert to Full-time</div>
        </Card>
      </div>

      {/* Application Form */}
      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Internship Application</h2>
            <p className="text-gray-600">Tell us about yourself and your preferences</p>
          </div>

          {/* Personal Information */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Building2 className="w-5 h-5 mr-2" />
              Personal Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currentLocation">Current City/Town *</Label>
                <Input
                  id="currentLocation"
                  value={formData.currentLocation}
                  onChange={(e) => handleInputChange('currentLocation', e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="country">Country of Residence *</Label>
              <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                <SelectTrigger>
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

          {/* Preferences */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Briefcase className="w-5 h-5 mr-2" />
              Career Preferences
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="preferredIndustry">Preferred Industry *</Label>
                <Select value={formData.preferredIndustry} onValueChange={(value) => handleInputChange('preferredIndustry', value)}>
                  <SelectTrigger>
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
                <Label htmlFor="preferredJobArea">Preferred Job Area *</Label>
                <Select value={formData.preferredJobArea} onValueChange={(value) => handleInputChange('preferredJobArea', value)}>
                  <SelectTrigger>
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
              <Label htmlFor="preferredLocation">Preferred Work Location</Label>
              <Input
                id="preferredLocation"
                value={formData.preferredLocation}
                onChange={(e) => handleInputChange('preferredLocation', e.target.value)}
                placeholder="e.g., New York, San Francisco, London"
              />
            </div>

            <div>
              <Label htmlFor="workPreference">Work Preference *</Label>
              <Select value={formData.workPreference} onValueChange={(value) => handleInputChange('workPreference', value)}>
                <SelectTrigger>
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

            {/* Checkboxes */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="openToRelocation"
                  checked={formData.openToRelocation}
                  onCheckedChange={(checked) => handleInputChange('openToRelocation', checked)}
                />
                <Label htmlFor="openToRelocation" className="flex items-center">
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
                <Label htmlFor="openToWeb3" className="flex items-center">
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
                <Label htmlFor="openToAI" className="flex items-center">
                  <Brain className="w-4 h-4 mr-1" />
                  Open to AI/Machine Learning opportunities
                </Label>
              </div>
            </div>
          </div>

          {/* Resume Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Resume & Cover Letter</h3>
            
            <div>
              <Label htmlFor="resume">Upload Resume *</Label>
              <Input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                required
              />
              <p className="text-sm text-gray-500 mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
            </div>

            <div>
              <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
              <Textarea
                id="coverLetter"
                value={formData.coverLetter}
                onChange={(e) => handleInputChange('coverLetter', e.target.value)}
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
              <Label htmlFor="termsAccepted" className="text-sm">
                I agree to the Terms and Conditions and Privacy Policy. I consent to sharing my resume 
                with Your Talent and partner companies for internship matching purposes. *
              </Label>
            </div>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700"
          >
            Submit Application
          </Button>
        </form>
      </Card>

      {/* AI Help Section */}
      <AskAIHelp />
    </div>
  );
};

export default Internships;
