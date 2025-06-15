
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, 
  Users, 
  Star, 
  TrendingUp, 
  DollarSign, 
  Award,
  MapPin,
  Calendar,
  Target,
  Briefcase,
  Globe,
  Heart
} from 'lucide-react';

interface CompanyInfo {
  id: string;
  name: string;
  industry: string;
  size: string;
  location: string;
  founded: number;
  website: string;
  description: string;
  logo?: string;
  rating: number;
  reviewCount: number;
  salaryRating: number;
  cultureRating: number;
  careerRating: number;
  benefits: string[];
  values: string[];
  recentNews: Array<{
    title: string;
    date: string;
    summary: string;
  }>;
  jobOpenings: number;
  employeeGrowth: number;
  diversity: {
    womenInTech: number;
    ethnicity: Record<string, number>;
  };
  techStack: string[];
  workCulture: {
    remote: boolean;
    flexibleHours: boolean;
    paidTimeOff: number;
    parentalLeave: number;
  };
}

const CompanyInsights: React.FC<{ companyName?: string }> = ({ companyName = "TechCorp" }) => {
  const [selectedCompany, setSelectedCompany] = useState<CompanyInfo>({
    id: '1',
    name: 'TechCorp',
    industry: 'Technology',
    size: '1,000-5,000 employees',
    location: 'San Francisco, CA',
    founded: 2010,
    website: 'https://techcorp.com',
    description: 'Leading technology company focused on innovative software solutions and digital transformation.',
    rating: 4.3,
    reviewCount: 1247,
    salaryRating: 4.1,
    cultureRating: 4.5,
    careerRating: 4.2,
    benefits: [
      'Health Insurance',
      'Dental Coverage',
      'Vision Insurance',
      '401(k) Matching',
      'Stock Options',
      'Flexible PTO',
      'Remote Work',
      'Learning Budget',
      'Gym Membership'
    ],
    values: ['Innovation', 'Collaboration', 'Integrity', 'Customer Focus', 'Continuous Learning'],
    recentNews: [
      {
        title: 'TechCorp Raises $50M Series C Funding',
        date: '2024-01-15',
        summary: 'Company announces major funding round to expand AI capabilities and market reach.'
      },
      {
        title: 'New Product Launch: AI-Powered Analytics Platform',
        date: '2024-01-10',
        summary: 'Revolutionary analytics platform launches with advanced machine learning features.'
      }
    ],
    jobOpenings: 47,
    employeeGrowth: 23,
    diversity: {
      womenInTech: 38,
      ethnicity: {
        'Asian': 35,
        'White': 40,
        'Hispanic': 15,
        'Black': 8,
        'Other': 2
      }
    },
    techStack: ['React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
    workCulture: {
      remote: true,
      flexibleHours: true,
      paidTimeOff: 25,
      parentalLeave: 16
    }
  });

  const RatingBar: React.FC<{ label: string; rating: number; icon: React.ReactNode }> = ({ label, rating, icon }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className="text-sm font-semibold">{rating}/5</span>
      </div>
      <Progress value={rating * 20} className="h-2" />
    </div>
  );

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              {selectedCompany.name.substring(0, 2)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{selectedCompany.name}</h1>
              <p className="text-gray-600">{selectedCompany.industry} • {selectedCompany.size}</p>
              <div className="flex items-center gap-2 mt-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-semibold">{selectedCompany.rating}</span>
                <span className="text-gray-500 text-sm">({selectedCompany.reviewCount} reviews)</span>
              </div>
            </div>
          </div>
          <Button variant="outline" className="border-cyan-200 text-cyan-600 hover:bg-cyan-50">
            <Heart className="w-4 h-4 mr-2" />
            Follow Company
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-sm text-gray-600">Headquarters</p>
              <p className="font-semibold">{selectedCompany.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Calendar className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-sm text-gray-600">Founded</p>
              <p className="font-semibold">{selectedCompany.founded}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Briefcase className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-sm text-gray-600">Open Positions</p>
              <p className="font-semibold">{selectedCompany.jobOpenings}</p>
            </div>
          </div>
        </div>

        <p className="text-gray-700 mb-6">{selectedCompany.description}</p>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="culture">Culture</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="diversity">Diversity</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                Company Ratings
              </h3>
              <div className="space-y-4">
                <RatingBar 
                  label="Overall Rating" 
                  rating={selectedCompany.rating} 
                  icon={<Building2 className="w-4 h-4 text-gray-600" />}
                />
                <RatingBar 
                  label="Salary & Benefits" 
                  rating={selectedCompany.salaryRating} 
                  icon={<DollarSign className="w-4 h-4 text-green-600" />}
                />
                <RatingBar 
                  label="Work Culture" 
                  rating={selectedCompany.cultureRating} 
                  icon={<Users className="w-4 h-4 text-blue-600" />}
                />
                <RatingBar 
                  label="Career Growth" 
                  rating={selectedCompany.careerRating} 
                  icon={<TrendingUp className="w-4 h-4 text-purple-600" />}
                />
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-600" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedCompany.techStack.map(tech => (
                  <Badge key={tech} variant="secondary" className="bg-blue-100 text-blue-700">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-6">
                <h4 className="font-medium mb-2">Company Growth</h4>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-semibold">+{selectedCompany.employeeGrowth}%</span>
                  <span className="text-gray-600 text-sm">employee growth this year</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="culture" className="space-y-6 mt-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Work Culture & Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Company Values</h4>
                <div className="space-y-2">
                  {selectedCompany.values.map(value => (
                    <div key={value} className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-cyan-600" />
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Work Environment</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Remote Work</span>
                    <Badge className={selectedCompany.workCulture.remote ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                      {selectedCompany.workCulture.remote ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Flexible Hours</span>
                    <Badge className={selectedCompany.workCulture.flexibleHours ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                      {selectedCompany.workCulture.flexibleHours ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Paid Time Off</span>
                    <span className="font-semibold">{selectedCompany.workCulture.paidTimeOff} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Parental Leave</span>
                    <span className="font-semibold">{selectedCompany.workCulture.parentalLeave} weeks</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-6 mt-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-green-600" />
              Benefits & Perks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedCompany.benefits.map(benefit => (
                <div key={benefit} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                  <Award className="w-4 h-4 text-green-600" />
                  <span className="text-green-800">{benefit}</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="diversity" className="space-y-6 mt-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Diversity & Inclusion
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Women in Tech</h4>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Progress value={selectedCompany.diversity.womenInTech} className="h-3" />
                  </div>
                  <span className="font-semibold">{selectedCompany.diversity.womenInTech}%</span>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Ethnic Diversity</h4>
                <div className="space-y-2">
                  {Object.entries(selectedCompany.diversity.ethnicity).map(([ethnicity, percentage]) => (
                    <div key={ethnicity} className="flex items-center justify-between">
                      <span className="text-sm">{ethnicity}</span>
                      <span className="font-semibold">{percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="news" className="space-y-6 mt-6">
          <div className="space-y-4">
            {selectedCompany.recentNews.map((news, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-lg">{news.title}</h4>
                  <span className="text-sm text-gray-500">{new Date(news.date).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-600">{news.summary}</p>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CompanyInsights;
