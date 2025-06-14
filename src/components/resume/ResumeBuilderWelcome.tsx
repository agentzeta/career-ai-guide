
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
  Briefcase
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105" 
                    onClick={onUploadClick}>
                <Upload className="w-16 h-16 text-blue-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Upload & Enhance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Have an existing resume? Upload it and let our AI enhance and optimize it for better results.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">Instant Analysis</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    onClick={onTemplateClick}>
                <Palette className="w-16 h-16 text-purple-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Choose Template</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start with professionally designed templates. Pick a style that matches your industry and personality.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-purple-50 text-purple-700">20+ Templates</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    onClick={onQuickBuildClick}>
                <Zap className="w-16 h-16 text-emerald-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">AI Quick Build</h3>
                <p className="text-gray-600 leading-relaxed">
                  Answer a few questions and let our AI create a complete, tailored resume in minutes.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">5 min setup</Badge>
                </div>
              </Card>
            </div>

            {/* Features Section for Resume tab */}
            <div className="bg-gray-50 rounded-3xl p-12 border max-w-5xl mx-auto mt-16">
              <h3 className="text-2xl font-light text-gray-900 mb-8">Why Choose Our AI Resume Builder?</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">AI-Powered Content</h4>
                  <p className="text-gray-600 text-sm">Smart suggestions for compelling content and industry-specific keywords</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">ATS-Optimized</h4>
                  <p className="text-gray-600 text-sm">Ensures your resume passes through applicant tracking systems</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Download className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">Multiple Formats</h4>
                  <p className="text-gray-600 text-sm">Export in PDF, Word, or share directly with employers</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-yellow-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">Real-time Preview</h4>
                  <p className="text-gray-600 text-sm">See changes instantly with our live preview editor</p>
                </div>
              </div>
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
