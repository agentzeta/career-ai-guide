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
import PreviousInternshipsSection from './PreviousInternshipsSection';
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
    projectsList: [''],
    achievementsList: [''],
    hackathonsList: [''],
    extracurricularsList: [''],
    previousInternships: [] as Array<{company: string, role: string, duration: string}>,
    github: '',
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

  const [uploading, setUploading] = useState({
    resume: false,
    projects: false
  });

  const [submitting, setSubmitting] = useState(false);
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

  const uploadFile = async (file: File, bucket: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return publicUrl;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'resume' | 'projects') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(prev => ({ ...prev, [type]: true }));

    try {
      const bucket = type === 'resume' ? 'internship-resumes' : 'internship-projects';
      const url = await uploadFile(file, bucket);
      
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
      setUploading(prev => ({ ...prev, [type]: false }));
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

    if (!formData.coverLetter || formData.coverLetter.trim() === '') {
      toast({
        title: "Cover Letter Required",
        description: "Please write a cover letter to continue.",
        variant: "destructive"
      });
      return;
    }

    setSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please log in to submit your application.",
          variant: "destructive"
        });
        return;
      }

      // Upload files and get URLs
      let resumeUrl = '';
      let projectsUrl = '';

      if (formData.resume) {
        resumeUrl = await uploadFile(formData.resume, 'internship-resumes');
      }

      if (formData.projectsShowcase) {
        projectsUrl = await uploadFile(formData.projectsShowcase, 'internship-projects');
      }

      // Prepare data for database
      const applicationData = {
        user_id: user.id,
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        current_location: formData.currentLocation,
        country: formData.country,
        highest_education: formData.highestEducation,
        college: formData.college,
        expected_graduation: formData.expectedGraduation,
        preferred_industry: formData.preferredIndustry,
        preferred_job_area: formData.preferredJobArea,
        preferred_location: formData.preferredLocation,
        work_preference: formData.workPreference,
        open_to_relocation: formData.openToRelocation,
        open_to_web3: formData.openToWeb3,
        open_to_ai: formData.openToAI,
        selected_skills: formData.selectedSkills,
        custom_skills: formData.customSkills,
        projects: formData.projectsList.filter(p => p.trim()).join('\n\n'),
        achievements: formData.achievementsList.filter(a => a.trim()).join('\n\n'),
        hackathons: formData.hackathonsList.filter(h => h.trim()).join('\n\n'),
        extracurriculars: formData.extracurricularsList.filter(e => e.trim()).join('\n\n'),
        previous_internships: JSON.stringify(formData.previousInternships.filter(i => i.company || i.role || i.duration)),
        github: formData.github,
        special_circumstances: formData.specialCircumstances,
        hours_per_day: formData.hoursPerDay,
        will_work_pro_bono: formData.willWorkProBono,
        open_to_other_opportunities: formData.openToOtherOpportunities,
        open_to_short_projects: formData.openToShortProjects,
        resume_url: resumeUrl,
        projects_showcase_url: projectsUrl,
        cover_letter: formData.coverLetter
      };

      const { error } = await supabase
        .from('internship_applications')
        .insert([applicationData]);

      if (error) throw error;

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
        openToAI: false, selectedSkills: [], customSkills: '',
        projectsList: [''], achievementsList: [''], hackathonsList: [''],
        extracurricularsList: [''], previousInternships: [], github: '',
        specialCircumstances: '', hoursPerDay: '', willWorkProBono: '',
        openToOtherOpportunities: false, openToShortProjects: false,
        resume: null, projectsShowcase: null, coverLetter: '', termsAccepted: false
      });

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission Failed",
        description: "Failed to submit application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="p-10 bg-gradient-to-br from-white via-gray-50/30 to-indigo-50/20 border-0 shadow-2xl rounded-3xl">
      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-4">
            <span className="text-2xl">🚀</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-3">
            Internship Application
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tell us about yourself and your aspirations. We'll help you find the perfect internship opportunity.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto"></div>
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

        <PreviousInternshipsSection 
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
          uploadingResume={uploading.resume}
          uploadingProjects={uploading.projects}
        />

        {/* Terms and Conditions */}
        <div className="space-y-6 p-6 bg-white/70 rounded-2xl border border-gray-200">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="termsAccepted"
              checked={formData.termsAccepted}
              onCheckedChange={(checked) => handleInputChange('termsAccepted', checked)}
              required
              className="mt-1"
            />
            <Label htmlFor="termsAccepted" className="text-sm leading-relaxed text-gray-700">
              I agree to the Terms and Conditions and Privacy Policy. I consent to sharing my information 
              with Your Talent and partner companies for internship matching purposes. *
            </Label>
          </div>
        </div>

        <Button 
          type="submit" 
          size="lg" 
          disabled={submitting}
          className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-700 hover:via-purple-700 hover:to-cyan-700 text-white font-bold py-6 text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          {submitting ? (
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting Your Application...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <span>Submit Application</span>
              <span className="text-2xl">🚀</span>
            </div>
          )}
        </Button>
      </form>
    </Card>
  );
};

export default InternshipForm;
