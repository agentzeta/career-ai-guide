
import React, { useState } from 'react';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import PlatformDialog from '@/components/learning-resources/PlatformDialog';
import PageTagline from '@/components/common/PageTagline';

const LearningResources = () => {
  const [embeddedPlatform, setEmbeddedPlatform] = useState<{name: string, url: string} | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const resourceLinks = [
    { name: 'Coursera', url: 'https://coursera.org', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
    { name: 'edX', url: 'https://edx.org', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
    { name: 'Udemy', url: 'https://udemy.com', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
    { name: 'Khan Academy', url: 'https://khanacademy.org', color: 'bg-green-50 hover:bg-green-100 border-green-200' },
    { name: 'Pluralsight', url: 'https://pluralsight.com', color: 'bg-pink-50 hover:bg-pink-100 border-pink-200' },
    { name: 'LinkedIn Learning', url: 'https://linkedin.com/learning', color: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200' },
    { name: 'Skillshare', url: 'https://skillshare.com', color: 'bg-teal-50 hover:bg-teal-100 border-teal-200' },
    { name: 'MasterClass', url: 'https://masterclass.com', color: 'bg-red-50 hover:bg-red-100 border-red-200' },
    { name: 'FreeCodeCamp', url: 'https://freecodecamp.org', color: 'bg-gray-50 hover:bg-gray-100 border-gray-200' },
    { name: 'Codecademy', url: 'https://codecademy.com', color: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200' },
    { name: 'DataCamp', url: 'https://datacamp.com', color: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200' },
    { name: 'Udacity', url: 'https://udacity.com', color: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200' },
    { name: 'Treehouse', url: 'https://teamtreehouse.com', color: 'bg-lime-50 hover:bg-lime-100 border-lime-200' },
    { name: 'Brilliant', url: 'https://brilliant.org', color: 'bg-violet-50 hover:bg-violet-100 border-violet-200' },
    { name: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu', color: 'bg-rose-50 hover:bg-rose-100 border-rose-200' },
    { name: 'IBM SkillsBuild', url: 'https://skillsbuild.org', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
    { name: 'DeepLearning.AI', url: 'https://deeplearning.ai', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
    { name: 'Google AI', url: 'https://ai.google/education', color: 'bg-green-50 hover:bg-green-100 border-green-200' },
    { name: 'OpenAI Learning', url: 'https://platform.openai.com/docs', color: 'bg-gray-50 hover:bg-gray-100 border-gray-200' },
    { name: 'NVIDIA Courses', url: 'https://www.nvidia.com/en-us/training', color: 'bg-green-50 hover:bg-green-100 border-green-200' },
    { name: 'Amazon Training', url: 'https://aws.amazon.com/training', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
    { name: 'Microsoft Learn', url: 'https://learn.microsoft.com', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
    { name: 'Anthropic', url: 'https://anthropic.com', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
    { name: 'Hugging Face', url: 'https://huggingface.co/learn', color: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200' },
    { name: 'HarvardX', url: 'https://www.edx.org/school/harvardx', color: 'bg-red-50 hover:bg-red-100 border-red-200' }
  ];

  const handlePlatformClick = (platform: { name: string; url: string }) => {
    console.log('Clicked platform:', platform.name);
    
    // List of platforms that typically allow embedding
    const embeddableList = [
      'Khan Academy', 'FreeCodeCamp', 'MIT OpenCourseWare', 
      'IBM SkillsBuild', 'Microsoft Learn', 'HarvardX'
    ];
    
    if (embeddableList.includes(platform.name)) {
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
    <div className="space-y-6">
      <PageTagline />
      <LearningResourcesContent 
        resourceLinks={resourceLinks}
        onPlatformClick={handlePlatformClick}
      />
      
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
