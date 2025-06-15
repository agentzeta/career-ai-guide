
import React from 'react';
import AppLayout from '@/components/AppLayout';
import { APIKeyManager } from '@/components/settings/APIKeyManager';
import PageTagline from '@/components/common/PageTagline';

const Settings = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account preferences and API integrations</p>
        </div>
        <APIKeyManager />
      </div>
    </AppLayout>
  );
};

export default Settings;
