
import React from 'react';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import PageTagline from '@/components/common/PageTagline';

const LearningResources = () => {
  const resourceLinks = [
    { name: 'Coursera', url: 'https://coursera.org', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
    { name: 'edX', url: 'https://edx.org', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
    { name: 'Udemy', url: 'https://udemy.com', color: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
    { name: 'Khan Academy', url: 'https://khanacademy.org', color: 'bg-green-50 hover:bg-green-100 border-green-200' },
    { name: 'Pluralsight', url: 'https://pluralsight.com', color: 'bg-pink-50 hover:bg-pink-100 border-pink-200' }
  ];

  const handlePlatformClick = (platform: { name: string; url: string }) => {
    console.log('Clicked platform:', platform.name);
    window.open(platform.url, '_blank');
  };

  return (
    <div className="space-y-6">
      <PageTagline />
      <LearningResourcesContent 
        resourceLinks={resourceLinks}
        onPlatformClick={handlePlatformClick}
      />
    </div>
  );
};

export default LearningResources;
