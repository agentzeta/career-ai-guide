
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { InternshipFormData, UploadState } from './types';

const initialFormData: InternshipFormData = {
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
  selectedSkills: [],
  customSkills: '',
  projectsList: [''],
  achievementsList: [''],
  hackathonsList: [''],
  extracurricularsList: [''],
  previousInternships: [],
  github: '',
  specialCircumstances: '',
  hoursPerDay: '',
  willWorkProBono: '',
  openToOtherOpportunities: false,
  openToShortProjects: false,
  resume: null,
  projectsShowcase: null,
  coverLetter: '',
  termsAccepted: false
};

export const useInternshipForm = () => {
  const [formData, setFormData] = useState<InternshipFormData>(initialFormData);
  const [uploading, setUploading] = useState<UploadState>({
    resume: false,
    projects: false
  });
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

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

  const validateForm = () => {
    if (!formData.termsAccepted) {
      toast({
        title: "Terms Required",
        description: "Please accept the terms and conditions to continue.",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.resume) {
      toast({
        title: "Resume Required",
        description: "Please upload your resume to continue.",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.coverLetter || formData.coverLetter.trim() === '') {
      toast({
        title: "Cover Letter Required",
        description: "Please write a cover letter to continue.",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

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
      setFormData(initialFormData);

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

  return {
    formData,
    uploading,
    submitting,
    handleInputChange,
    handleSkillToggle,
    handleFileUpload,
    handleSubmit
  };
};
