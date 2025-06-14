
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  type: string;
  salary: string;
  description: string;
  tags: string[];
  postedAt: string;
  remote?: boolean;
  urgent?: boolean;
  skills?: string[];
}
