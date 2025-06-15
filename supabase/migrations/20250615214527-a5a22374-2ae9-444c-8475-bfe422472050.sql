
-- Create internship_applications table
CREATE TABLE public.internship_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  current_location TEXT,
  country TEXT,
  highest_education TEXT,
  college TEXT,
  expected_graduation TEXT,
  preferred_industry TEXT,
  preferred_job_area TEXT,
  preferred_location TEXT,
  work_preference TEXT,
  open_to_relocation BOOLEAN DEFAULT FALSE,
  open_to_web3 BOOLEAN DEFAULT FALSE,
  open_to_ai BOOLEAN DEFAULT FALSE,
  selected_skills TEXT[], -- Array of skills
  custom_skills TEXT,
  projects TEXT,
  achievements TEXT,
  hackathons TEXT,
  github TEXT,
  extracurriculars TEXT,
  previous_internships TEXT, -- New field for previous internships
  special_circumstances TEXT,
  hours_per_day TEXT,
  will_work_pro_bono TEXT,
  open_to_other_opportunities BOOLEAN DEFAULT FALSE,
  open_to_short_projects BOOLEAN DEFAULT FALSE,
  resume_url TEXT, -- Store file URLs
  projects_showcase_url TEXT,
  cover_letter TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add Row Level Security (RLS)
ALTER TABLE public.internship_applications ENABLE ROW LEVEL SECURITY;

-- Create policies for internship applications
CREATE POLICY "Users can view their own applications" 
  ON public.internship_applications 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own applications" 
  ON public.internship_applications 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications" 
  ON public.internship_applications 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own applications" 
  ON public.internship_applications 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Add admin policy for viewing all applications (for sorting/filtering)
CREATE POLICY "Admins can view all applications" 
  ON public.internship_applications 
  FOR SELECT 
  USING (auth.jwt() ->> 'role' = 'admin');

-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('internship-resumes', 'internship-resumes', false),
  ('internship-projects', 'internship-projects', false);

-- Create storage policies for resumes
CREATE POLICY "Users can upload their own resumes" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (bucket_id = 'internship-resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own resumes" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'internship-resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own resumes" 
  ON storage.objects 
  FOR UPDATE 
  USING (bucket_id = 'internship-resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own resumes" 
  ON storage.objects 
  FOR DELETE 
  USING (bucket_id = 'internship-resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create storage policies for project showcases
CREATE POLICY "Users can upload their own projects" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (bucket_id = 'internship-projects' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own projects" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'internship-projects' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own projects" 
  ON storage.objects 
  FOR UPDATE 
  USING (bucket_id = 'internship-projects' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own projects" 
  ON storage.objects 
  FOR DELETE 
  USING (bucket_id = 'internship-projects' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Admin policies for storage (to view all files)
CREATE POLICY "Admins can view all resumes" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'internship-resumes' AND auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Admins can view all projects" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'internship-projects' AND auth.jwt() ->> 'role' = 'admin');

-- Create indexes for better sorting performance
CREATE INDEX idx_internship_applications_created_at ON public.internship_applications(created_at);
CREATE INDEX idx_internship_applications_full_name ON public.internship_applications(full_name);
CREATE INDEX idx_internship_applications_education ON public.internship_applications(highest_education);
CREATE INDEX idx_internship_applications_college ON public.internship_applications(college);
CREATE INDEX idx_internship_applications_skills ON public.internship_applications USING GIN(selected_skills);
CREATE INDEX idx_internship_applications_industry ON public.internship_applications(preferred_industry);

-- Create trigger for updated_at
CREATE TRIGGER update_internship_applications_updated_at
  BEFORE UPDATE ON public.internship_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
