
import React from 'react';
import InternshipsHeader from '@/components/internships/InternshipsHeader';
import InternshipForm from '@/components/internships/InternshipForm';
import AskAIHelp from '@/components/common/AskAIHelp';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { useNavigate } from 'react-router-dom';

const Internships: React.FC = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Internships', current: true }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      <InternshipsHeader />
      <InternshipForm />
      <AskAIHelp />
      
      {/* Call to Action */}
      <CallToAction
        title="Ready to Launch Your Career?"
        description="Find the perfect internship opportunity that matches your skills and career goals. Get personalized recommendations and application support."
        primaryAction={{
          label: "Complete Application",
          onClick: () => console.log('Completing application')
        }}
        secondaryAction={{
          label: "Browse Opportunities",
          onClick: () => navigate('/jobs-browser')
        }}
      />
    </div>
  );
};

export default Internships;
