
import Navigation from '@/components/Navigation';
import UserDashboard from '@/components/dashboard/UserDashboard';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-900 mb-4">
              Your Career Command Center
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Track your applications, monitor learning progress, and stay on top of your career goals
            </p>
          </div>

          <UserDashboard />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
