
import React from 'react';
import AppLayout from '@/components/AppLayout';
import InternshipsHeader from '@/components/internships/InternshipsHeader';
import InternshipForm from '@/components/internships/InternshipForm';
import AskAIHelp from '@/components/common/AskAIHelp';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Building2, 
  Clock, 
  DollarSign,
  ExternalLink,
  Bookmark
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Internships: React.FC = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Internships', current: true }
  ];

  // Mock internship data - in real app this would come from API
  const mockInternships = [
    {
      id: 1,
      title: 'Software Engineering Intern',
      company: 'TechCorp UK',
      location: 'London, UK',
      type: 'Full-time',
      duration: '3 months',
      stipend: '£1,200/month',
      description: 'Join our engineering team to work on cutting-edge web applications...',
      skills: ['React', 'JavaScript', 'Node.js'],
      posted: '2 days ago',
      deadline: 'Dec 31, 2024'
    },
    {
      id: 2,
      title: 'Data Science Intern',
      company: 'DataFlow Ltd',
      location: 'Manchester, UK',
      type: 'Part-time',
      duration: '6 months',
      stipend: '£800/month',
      description: 'Work with our data science team on machine learning projects...',
      skills: ['Python', 'Machine Learning', 'SQL'],
      posted: '1 week ago',
      deadline: 'Jan 15, 2025'
    },
    {
      id: 3,
      title: 'Digital Marketing Intern',
      company: 'Creative Agency',
      location: 'Birmingham, UK',
      type: 'Full-time',
      duration: '4 months',
      stipend: '£1,000/month',
      description: 'Support our marketing campaigns and content creation...',
      skills: ['Content Marketing', 'Social Media', 'Analytics'],
      posted: '3 days ago',
      deadline: 'Jan 10, 2025'
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
        <InternshipsHeader />
        <InternshipForm />
        
        {/* Available Internships Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900">Available Internships</h2>
            <Button variant="outline">View All</Button>
          </div>

          {/* Search Bar */}
          <Card className="p-4">
            <div className="flex space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search internships..."
                  className="pl-10"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Location"
                  className="pl-10 w-48"
                />
              </div>
              <Button>Search</Button>
            </div>
          </Card>

          {/* Internship Listings */}
          <div className="grid gap-6">
            {mockInternships.map((internship) => (
              <Card key={internship.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{internship.title}</h3>
                    <div className="flex items-center space-x-4 text-gray-600 mb-2">
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-1" />
                        {internship.company}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {internship.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {internship.duration}
                      </div>
                    </div>
                    <div className="flex items-center text-green-600 font-medium mb-2">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {internship.stipend}
                    </div>
                    <Badge variant="secondary" className="mr-2">{internship.type}</Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-gray-500">{internship.posted}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{internship.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {internship.skills.map((skill) => (
                    <Badge key={skill} variant="outline">{skill}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Deadline: {internship.deadline}
                  </span>
                  <div className="flex space-x-2">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <AskAIHelp />
        
        {/* Call to Action */}
        <CallToAction
          title="Ready to Launch Your Career?"
          description="Find the perfect internship opportunity that matches your skills and career goals. Get personalized recommendations and application support."
          primaryAction={{
            label: "Complete Application",
            onClick: () => console.log('Completing application')
          }}
          secondaryAction={{
            label: "Browse More Opportunities",
            onClick: () => navigate('/jobs-browser')
          }}
        />
      </div>
    </AppLayout>
  );
};

export default Internships;
