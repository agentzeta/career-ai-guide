
import { useToast } from '@/hooks/use-toast';

export const useNotifications = () => {
  const { toast } = useToast();

  const notifySuccess = (title: string, description?: string) => {
    toast({
      title,
      description,
      duration: 3000
    });
  };

  const notifyError = (title: string, description?: string) => {
    toast({
      title,
      description,
      variant: "destructive",
      duration: 4000
    });
  };

  const notifyInfo = (title: string, description?: string) => {
    toast({
      title,
      description,
      duration: 3000
    });
  };

  const notifyResumeSaved = () => {
    toast({
      title: "Resume Saved",
      description: "Your resume has been successfully saved to your career notebook!",
      duration: 3000
    });
  };

  const notifyJobApplicationSubmitted = (jobTitle?: string) => {
    toast({
      title: "Application Submitted",
      description: jobTitle 
        ? `Your application for ${jobTitle} has been successfully submitted!`
        : "Your job application has been successfully submitted!",
      duration: 4000
    });
  };

  const notifyJobSaved = (jobTitle?: string) => {
    toast({
      title: "Job Saved",
      description: jobTitle 
        ? `${jobTitle} has been saved to your favorites!`
        : "Job has been saved to your favorites!",
      duration: 3000
    });
  };

  return {
    notifySuccess,
    notifyError,
    notifyInfo,
    notifyResumeSaved,
    notifyJobApplicationSubmitted,
    notifyJobSaved
  };
};
