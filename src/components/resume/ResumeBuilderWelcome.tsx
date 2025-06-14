
import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Sparkles, 
  Palette,
  Zap,
  Eye,
  Download,
  FileText,
  Mail,
  Briefcase,
  ArrowRight
} from "lucide-react";
import CoverLetterBuilder from './CoverLetterBuilder';
import PortfolioShowcase from './PortfolioShowcase';

interface ResumeBuilderWelcomeProps {
  activeTab: 'resume' | 'cover-letter' | 'portfolio';
  setActiveTab: (tab: 'resume' | 'cover-letter' | 'portfolio') => void;
  onUploadClick: () => void;
  onTemplateClick: () => void;
  onQuickBuildClick: () => void;
}

const ResumeBuilderWelcome: React.FC<ResumeBuilderWelcomeProps> = ({
  activeTab,
  setActiveTab,
  onUploadClick,
  onTemplateClick,
  onQuickBuildClick
}) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <Sparkles className="w-16 h-16 text-blue-600 mr-4" />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-gray-900">AI</span>
            </div>
          </div>
          <h1 className="text-6xl font-light text-gray-900">Career Documents</h1>
        </div>
        
        <p className="text-2xl text-gray-600 mb-16 leading-relaxed max-w-4xl mx-auto">
          Create professional resumes, compelling cover letters, and showcase your portfolio. 
          All powered by AI to help you stand out in your job search.
        </p>

        {/* Why Choose Section - Now at the top */}
        <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-rose-50 rounded-3xl p-12 border border-purple-100 max-w-5xl mx-auto mb-16">
          <h3 className="text-3xl font-light text-gray-900 mb-4">Why Choose Our AI Resume Builder?</h3>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Experience the future of resume building with our advanced AI technology that understands your career journey
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-3">AI-Powered Content</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Smart suggestions for compelling content and industry-specific keywords that recruiters love</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-3">ATS-Optimized</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Ensures your resume passes through applicant tracking systems with 95% success rate</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-3">Multiple Formats</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Export in PDF, Word, or share directly with employers through our platform</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-3">Real-time Preview</h4>
              <p className="text-gray-600 text-sm leading-relaxed">See changes instantly with our live preview editor and get immediate feedback</p>
            </div>
          </div>
          
          {/* Call-to-Action Button */}
          <div className="mt-12">
            <Button 
              onClick={onQuickBuildClick}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Start Building Your Resume Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-sm text-gray-500 mt-3">Get started in just 5 minutes with our AI assistant</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Button
              variant={activeTab === 'resume' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('resume')}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Resume Builder
            </Button>
            <Button
              variant={activeTab === 'cover-letter' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('cover-letter')}
              className="flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Cover Letters
            </Button>
            <Button
              variant={activeTab === 'portfolio' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('portfolio')}
              className="flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Portfolio
            </Button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'resume' && (
          <>
            {/* Main Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200" 
                    onClick={onUploadClick}>
                <Upload className="w-16 h-16 text-blue-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Upload & Enhance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Have an existing resume? Upload it and let our AI enhance and optimize it for better results.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-300">Instant Analysis</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
                    onClick={onTemplateClick}>
                <Palette className="w-16 h-16 text-purple-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Choose Template</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start with professionally designed templates. Pick a style that matches your industry and personality.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-300">20+ Templates</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200"
                    onClick={onQuickBuildClick}>
                <Zap className="w-16 h-16 text-emerald-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">AI Quick Build</h3>
                <p className="text-gray-600 leading-relaxed">
                  Answer a few questions and let our AI create a complete, tailored resume in minutes.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 border-emerald-300">5 min setup</Badge>
                </div>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'cover-letter' && (
          <div className="max-w-4xl mx-auto">
            <CoverLetterBuilder />
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="max-w-6xl mx-auto">
            <PortfolioShowcase />
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeBuilderWelcome;
