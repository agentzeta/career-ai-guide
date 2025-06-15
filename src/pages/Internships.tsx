
import React from 'react';
import InternshipsHeader from '@/components/internships/InternshipsHeader';
import InternshipForm from '@/components/internships/InternshipForm';
import AskAIHelp from '@/components/common/AskAIHelp';

const Internships: React.FC = () => {
  return (
    <div className="space-y-8">
      <InternshipsHeader />
      <InternshipForm />
      <AskAIHelp />
    </div>
  );
};

export default Internships;
