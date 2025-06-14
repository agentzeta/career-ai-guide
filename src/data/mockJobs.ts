
import { Job } from '@/types/job';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    industry: 'Technology',
    type: 'Full-time',
    salary: '$120,000 - $150,000',
    description: 'We are looking for a senior frontend developer to join our dynamic team and build cutting-edge web applications.',
    tags: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Git'],
    postedAt: '2 days ago'
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'InnovateCorp',
    location: 'New York, NY',
    industry: 'Fintech',
    type: 'Full-time',
    salary: '$130,000 - $160,000',
    description: 'Lead product strategy and development for our innovative financial technology solutions.',
    tags: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
    postedAt: '1 day ago'
  },
  {
    id: '3',
    title: 'UX Designer',
    company: 'DesignStudio',
    location: 'Remote',
    industry: 'Design',
    type: 'Contract',
    salary: '$80,000 - $100,000',
    description: 'Create exceptional user experiences for web and mobile applications.',
    tags: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    postedAt: '3 days ago'
  }
];
