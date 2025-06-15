
import React from 'react';
import AppLayout from '@/components/AppLayout';
import CommunityChannel from '@/components/community/CommunityChannel';
import CommunityChat from '@/components/community/CommunityChat';

const Community = () => {
  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center py-8 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200 mb-6">
            <h1 className="text-3xl font-light text-slate-900 mb-3">
              Community Hub
            </h1>
            <p className="text-lg text-slate-600 font-light">
              Connect, learn, and share your career journey with fellow learners
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
            {/* Left Column - Channel */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <CommunityChannel />
            </div>

            {/* Right Column - Community Chat */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <CommunityChat />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Community;
