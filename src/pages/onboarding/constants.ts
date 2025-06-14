
import { User, Target, BookOpen, Sparkles } from 'lucide-react';

export const skillOptions = [
  'JavaScript', 'Python', 'React', 'Node.js', 'Data Analysis', 
  'Machine Learning', 'System Design', 'Leadership', 'Project Management',
  'Public Speaking', 'Team Building', 'Strategic Planning'
];

export const careerGoalOptions = [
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

export const onboardingSteps = [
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
