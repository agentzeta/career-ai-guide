
import React, { useState } from 'react';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import PlatformDialog from '@/components/learning-resources/PlatformDialog';
import LearningPathDisplay from '@/components/learning-resources/LearningPathDisplay';
import CourseCurriculumGenerator from '@/components/learning-resources/CourseCurriculumGenerator';
import PageTagline from '@/components/common/PageTagline';

const LearningResources = () => {
  const [embeddedPlatform, setEmbeddedPlatform] = useState<{name: string, url: string} | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  // Mock learning path data - in real app, this would come from state/API
  const mockLearningPath = {
    title: 'Full Stack Development Path',
    modules: [
      {
        id: 1,
        title: 'JavaScript Fundamentals',
        status: 'completed' as const,
        duration: '4 weeks',
        progress: 100
      },
      {
        id: 2,
        title: 'React Development',
        status: 'in-progress' as const,
        duration: '6 weeks',
        progress: 65
      },
      {
        id: 3,
        title: 'Backend Development',
        status: 'locked' as const,
        duration: '8 weeks',
        progress: 0
      }
    ],
    overallProgress: 55
  };

  const resourceLinks = [
    { name: 'Coursera', url: 'https://coursera.org', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200', embeddable: false },
    { name: 'edX', url: 'https://edx.org', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200', embeddable: false },
    { name: 'Udemy', url: 'https://udemy.com', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200', embeddable: false },
    { name: 'Khan Academy', url: 'https://khanacademy.org', color: 'bg-green-50 hover:bg-green-100 border-green-200', embeddable: true },
    { name: 'Pluralsight', url: 'https://pluralsight.com', color: 'bg-pink-50 hover:bg-pink-100 border-pink-200', embeddable: false },
    { name: 'LinkedIn Learning', url: 'https://linkedin.com/learning', color: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200', embeddable: false },
    { name: 'Skillshare', url: 'https://skillshare.com', color: 'bg-teal-50 hover:bg-teal-100 border-teal-200', embeddable: false },
    { name: 'MasterClass', url: 'https://masterclass.com', color: 'bg-red-50 hover:bg-red-100 border-red-200', embeddable: false },
    { name: 'FreeCodeCamp', url: 'https://freecodecamp.org', color: 'bg-gray-50 hover:bg-gray-100 border-gray-200', embeddable: true },
    { name: 'Codecademy', url: 'https://codecademy.com', color: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200', embeddable: false },
    { name: 'DataCamp', url: 'https://datacamp.com', color: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200', embeddable: false },
    { name: 'Udacity', url: 'https://udacity.com', color: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200', embeddable: false },
    { name: 'Treehouse', url: 'https://teamtreehouse.com', color: 'bg-lime-50 hover:bg-lime-100 border-lime-200', embeddable: false },
    { name: 'Brilliant', url: 'https://brilliant.org', color: 'bg-violet-50 hover:bg-violet-100 border-violet-200', embeddable: false },
    { name: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu', color: 'bg-rose-50 hover:bg-rose-100 border-rose-200', embeddable: true },
    { name: 'IBM SkillsBuild', url: 'https://skillsbuild.org', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200', embeddable: true },
    { name: 'DeepLearning.AI', url: 'https://deeplearning.ai', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200', embeddable: false },
    { name: 'Google AI', url: 'https://ai.google/education', color: 'bg-green-50 hover:bg-green-100 border-green-200', embeddable: false },
    { name: 'OpenAI Learning', url: 'https://platform.openai.com/docs', color: 'bg-gray-50 hover:bg-gray-100 border-gray-200', embeddable: false },
    { name: 'NVIDIA Courses', url: 'https://www.nvidia.com/en-us/training', color: 'bg-green-50 hover:bg-green-100 border-green-200', embeddable: false },
    { name: 'Amazon Training', url: 'https://aws.amazon.com/training', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200', embeddable: false },
    { name: 'Microsoft Learn', url: 'https://learn.microsoft.com', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200', embeddable: true },
    { name: 'Anthropic', url: 'https://anthropic.com', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200', embeddable: false },
    { name: 'Hugging Face', url: 'https://huggingface.co/learn', color: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200', embeddable: false },
    { name: 'HarvardX', url: 'https://www.edx.org/school/harvardx', color: 'bg-red-50 hover:bg-red-100 border-red-200', embeddable: true },
    { name: 'YouTube', url: 'https://youtube.com', color: 'bg-red-50 hover:bg-red-100 border-red-200', embeddable: true },
    { name: 'Zapier', url: 'https://zapier.com/learn', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200', embeddable: true },
    { name: 'n8n', url: 'https://docs.n8n.io', color: 'bg-pink-50 hover:bg-pink-100 border-pink-200', embeddable: true }
  ];

  const handlePlatformClick = (platform: { name: string; url: string }) => {
    console.log('Clicked platform:', platform.name);
    
    // Find the platform config to check if it's embeddable
    const platformConfig = resourceLinks.find(link => link.name === platform.name);
    
    if (platformConfig?.embeddable) {
      setEmbeddedPlatform(platform);
    } else {
      // For platforms that don't allow embedding, open in new tab
      window.open(platform.url, '_blank');
    }
  };

  const handleCloseEmbedded = () => {
    setEmbeddedPlatform(null);
    setIsMaximized(false);
  };

  const handleToggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };

  const handleOpenInNewTab = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {/* Your Learning Path Section */}
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Learning Resources</h1>
          <p className="text-lg text-gray-600">
            AI-curated resources perfectly matched to your learning path
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-light text-gray-900">Your Learning Path</h2>
          <LearningPathDisplay learningPath={mockLearningPath} />
        </div>
      </div>

      {/* AI Course Curriculum Generator */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-900">AI Course Curriculum Generator</h2>
        <CourseCurriculumGenerator />
      </div>

      {/* Learning Resources Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-900">Popular Learning Platforms</h2>
        <LearningResourcesContent 
          resourceLinks={resourceLinks}
          onPlatformClick={handlePlatformClick}
        />
      </div>
      
      <PlatformDialog
        embeddedPlatform={embeddedPlatform}
        isMaximized={isMaximized}
        onClose={handleCloseEmbedded}
        onToggleMaximize={handleToggleMaximize}
        onOpenInNewTab={handleOpenInNewTab}
      />
    </div>
  );
};

export default LearningResources;
