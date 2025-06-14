
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, BookOpen, FileText, Users, Target, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const GettingStartedGuide: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-medium text-gray-900">Get Started</h3>
      </div>
      
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">1. Skills Assessment</h4>
              <p className="text-sm text-gray-600">Discover your strengths</p>
            </div>
          </div>
          <Link to="/skills">
            <Button variant="outline" size="sm" className="w-full">
              <PlayCircle className="w-4 h-4 mr-2" />
              Start Assessment
            </Button>
          </Link>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">2. Learning Path</h4>
              <p className="text-sm text-gray-600">Build relevant skills</p>
            </div>
          </div>
          <Link to="/learning-path">
            <Button variant="outline" size="sm" className="w-full">
              <Target className="w-4 h-4 mr-2" />
              View Courses
            </Button>
          </Link>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <FileText className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">3. Build Resume</h4>
              <p className="text-sm text-gray-600">Create your profile</p>
            </div>
          </div>
          <Link to="/resume-builder">
            <Button variant="outline" size="sm" className="w-full">
              <FileText className="w-4 h-4 mr-2" />
              Start Building
            </Button>
          </Link>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">4. Practice Interview</h4>
              <p className="text-sm text-gray-600">Prepare for success</p>
            </div>
          </div>
          <Link to="/interview">
            <Button variant="outline" size="sm" className="w-full">
              <PlayCircle className="w-4 h-4 mr-2" />
              Start Practice
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default GettingStartedGuide;
