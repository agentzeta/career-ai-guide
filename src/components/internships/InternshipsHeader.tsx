
import React from 'react';
import { GraduationCap, DollarSign, Compass } from 'lucide-react';

const InternshipsHeader: React.FC = () => {
  return (
    <>
      {/* Header with gradient background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 rounded-2xl p-8">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-100/20 to-teal-100/20"></div>
        <div className="relative text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
            Launch Your Career Journey
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join thousands of students and recent graduates who have found amazing internship opportunities. 
            Tell us about yourself and let us match you with the perfect companies.
          </p>
        </div>
      </div>

      {/* Motivational Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Gain Experience While Studying</h3>
          <p className="text-gray-600">
            Build real-world skills and experience that complement your academic learning. 
            Work on meaningful projects that enhance your resume and prepare you for your career.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-green-100 to-green-200 rounded-full flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Earn Extra Income</h3>
          <p className="text-gray-600">
            Turn your skills into earning opportunities. Many internships offer competitive compensation 
            to help support your studies and reduce financial stress.
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
            <Compass className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Expand Your Horizons</h3>
          <p className="text-gray-600">
            Discover new industries, technologies, and career paths. Network with professionals 
            and explore opportunities you might never have considered before.
          </p>
        </div>
      </div>
    </>
  );
};

export default InternshipsHeader;
