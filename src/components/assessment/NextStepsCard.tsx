
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { TrendingUp, BookOpen, Briefcase } from 'lucide-react';

const NextStepsCard: React.FC = () => {
  return (
    <Card className="p-6 border border-gray-200 shadow-sm">
      <h3 className="text-xl font-medium text-gray-900 mb-4 flex items-center">
        <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
        Recommended Next Steps
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/learning-path">
          <Button className="bg-black text-white hover:bg-gray-800 h-auto p-4 justify-start w-full">
            <div className="text-left">
              <div className="font-medium flex items-center">
                <BookOpen className="w-4 h-4 mr-2" />
                Create Learning Path
              </div>
              <div className="text-sm opacity-80 font-light">Get personalized skill development plan</div>
            </div>
          </Button>
        </Link>
        <Link to="/jobs">
          <Button variant="outline" className="border-gray-300 h-auto p-4 justify-start w-full">
            <div className="text-left">
              <div className="font-medium flex items-center">
                <Briefcase className="w-4 h-4 mr-2" />
                Browse Job Opportunities
              </div>
              <div className="text-sm text-gray-600 font-light">Find roles that match your skills</div>
            </div>
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default NextStepsCard;
