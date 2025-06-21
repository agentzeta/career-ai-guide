
import React from 'react';
import AppLayout from '@/components/AppLayout';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const CoverLetterBuilderPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Cover Letter Builder', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <CoverLetterBuilder />
      </div>
    </AppLayout>
  );
};

export default CoverLetterBuilderPage;
