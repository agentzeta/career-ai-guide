
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  onboarding_completed: boolean;
  created_at: Date;
}

export interface UserProfile {
  id: string;
  user_id: string;
  current_role: string;
  experience_years: number;
  education: string;
  location: string;
  bio: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  difficulty_level: number;
  market_demand: number;
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_id: string;
  current_level: number;
  target_level: number;
  last_assessed: Date;
  skill: Skill;
}

export interface CareerGoal {
  id: string;
  user_id: string;
  target_role: string;
  target_company?: string;
  target_timeline: number;
  priority_level: number;
}

export interface LearningPath {
  id: string;
  user_id: string;
  goal_id: string;
  estimated_duration: number;
  completion_percentage: number;
  status: 'active' | 'completed' | 'paused';
  phases: LearningPhase[];
}

export interface LearningPhase {
  id: string;
  title: string;
  description: string;
  order_index: number;
  estimated_weeks: number;
  skills_to_acquire: string[];
  courses: Course[];
  projects: Project[];
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  url: string;
  price: number;
  duration: number;
  skill_tags: string[];
  difficulty: number;
  rating: number;
  enrolled: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  skills_required: string[];
  estimated_time: number;
  github_template?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface InterviewSession {
  id: string;
  user_id: string;
  session_type: 'technical' | 'behavioral' | 'case_study' | 'presentation';
  video_url?: string;
  transcript?: string;
  ai_feedback?: string;
  confidence_score?: number;
  clarity_score?: number;
  created_at: Date;
}

export interface SkillAssessment {
  id: string;
  user_id: string;
  skill_id: string;
  score: number;
  assessment_data: any;
  completed_at: Date;
}

export type ExperienceLevel = 'entry' | 'junior' | 'mid' | 'senior' | 'expert';
export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic' | 'reading';
export type TimelineGoal = '3_months' | '6_months' | '1_year' | '2_years';
