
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

  const mockEntries = [
    { id: 1, title: 'First networking event', date: '2024-01-15', type: 'networking' },
    { id: 2, title: 'JavaScript course completed', date: '2024-01-20', type: 'learning' }
  ];

  const mockEvents = [
    { id: 1, title: 'Team meeting', time: '10:00 AM', type: 'meeting' },
    { id: 2, title: 'Interview prep', time: '2:00 PM', type: 'interview' }
  ];

  const handleAddFirstEntry = () => {
    console.log('Adding first entry');
  };

  const getTypeIcon = (type: string) => {
    return '📝'; // Simple icon for now
  };

  const handleNewEntry = () => {
    console.log('Creating new entry');
  };

  const handleViewAll = () => {
    console.log('Viewing all entries');
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <NotebookHeader />
        <NotebookOverview 
          entries={mockEntries}
          todaysEvents={mockEvents}
          onAddFirstEntry={handleAddFirstEntry}
          getTypeIcon={getTypeIcon}
          onNewEntry={handleNewEntry}
          onViewAll={handleViewAll}
        />
      </div>
    </AppLayout>
  );
};

export default CareerNotebook;
