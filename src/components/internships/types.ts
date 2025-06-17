
export interface InternshipFormData {
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  country: string;
  highestEducation: string;
  college: string;
  expectedGraduation: string;
  preferredIndustry: string;
  preferredJobArea: string;
  preferredLocation: string;
  workPreference: string;
  openToRelocation: boolean;
  openToWeb3: boolean;
  openToAI: boolean;
  selectedSkills: string[];
  customSkills: string;
  projectsList: string[];
  achievementsList: string[];
  hackathonsList: string[];
  extracurricularsList: string[];
  previousInternships: Array<{company: string, role: string, duration: string}>;
  github: string;
  specialCircumstances: string;
  hoursPerDay: string;
  willWorkProBono: string;
  openToOtherOpportunities: boolean;
  openToShortProjects: boolean;
  resume: File | null;
  projectsShowcase: File | null;
  coverLetter: string;
  termsAccepted: boolean;
  applicationTermsAccepted?: boolean;
}

export interface UploadState {
  resume: boolean;
  projects: boolean;
}
