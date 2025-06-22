
import React from 'react';
import AppLayout from '@/components/AppLayout';
import NotebookHeader from '@/components/notebook/NotebookHeader';
import NotebookOverview from '@/components/notebook/NotebookOverview';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const CareerNotebook: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'My Career Notebook', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <NotebookHeader />
        <NotebookOverview />
      </div>
    </AppLayout>
  );
};

export default CareerNotebook;
