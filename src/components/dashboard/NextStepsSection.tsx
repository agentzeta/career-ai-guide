
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, Award, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const NextStepsSection: React.FC = () => {
  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
      <div className="text-center">
        <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-900 mb-2">Ready to Take the Next Step?</h3>
        <p className="text-gray-600 mb-6">
          Complete your skills assessment to unlock personalized recommendations and start your career transformation.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/skills">
            <Button className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white">
              <Award className="w-4 h-4 mr-2" />
              Take Skills Assessment
            </Button>
          </Link>
          <Link to="/interview">
            <Button className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              Practice Interview Skills
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default NextStepsSection;
