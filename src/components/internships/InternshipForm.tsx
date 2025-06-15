
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import CareerPreferencesSection from './CareerPreferencesSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import AvailabilitySection from './AvailabilitySection';
import PreferencesCheckboxes from './PreferencesCheckboxes';
import FileUploadSection from './FileUploadSection';

const InternshipForm: React.FC = () => {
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
    <Card className="p-8 bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
            Internship Application
          </h2>
          <p className="text-gray-600">Tell us about yourself and your aspirations</p>
        </div>

        <PersonalInfoSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          countries={countries} 
        />

        <EducationSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          educationLevels={educationLevels} 
        />

        <CareerPreferencesSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          industries={industries}
          jobAreas={jobAreas}
        />

        <SkillsSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          onSkillToggle={handleSkillToggle}
          availableSkills={availableSkills}
        />

        <ExperienceSection 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <AvailabilitySection 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <PreferencesCheckboxes 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <FileUploadSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          onFileUpload={handleFileUpload}
          uploadingResume={uploadingResume}
          uploadingProjects={uploadingProjects}
        />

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
  );
};

export default InternshipForm;
