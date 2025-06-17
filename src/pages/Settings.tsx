
import React, { useState } from 'react';
import { APIKeyManager } from '@/components/settings/APIKeyManager';
import PageTagline from '@/components/common/PageTagline';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, User, Settings as SettingsIcon } from 'lucide-react';

const Settings = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);

  return (
    <div className="space-y-6">
      <PageTagline />
      
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 rounded-2xl p-6 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/20 via-teal-50/20 to-cyan-50/20"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-teal-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative text-center space-y-3">
          <div className="flex justify-center items-center mb-3">
            <div className="relative p-2 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl shadow-lg">
              <div className="text-white text-2xl">⚙️</div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-emerald-700 to-teal-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Settings
          </h1>
          
          <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-light">
            Manage your account preferences and API integrations
          </p>
        </div>
      </div>

      {/* Mode Switcher */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <SettingsIcon className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-lg font-semibold text-slate-900">User Mode</h3>
              <p className="text-sm text-slate-600">Switch between user and admin privileges</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge 
              variant={isAdminMode ? "secondary" : "default"}
              className="flex items-center space-x-1"
            >
              <User className="w-3 h-3" />
              <span>User</span>
            </Badge>
            <Button
              variant={isAdminMode ? "default" : "outline"}
              size="sm"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={isAdminMode ? "bg-red-500 hover:bg-red-600 text-white" : ""}
            >
              <Shield className="w-4 h-4 mr-1" />
              {isAdminMode ? "Exit Admin" : "Admin Mode"}
            </Button>
            {isAdminMode && (
              <Badge className="bg-red-100 text-red-700 border-red-200">
                <Shield className="w-3 h-3 mr-1" />
                Admin Active
              </Badge>
            )}
          </div>
        </div>
      </Card>

      <APIKeyManager />
    </div>
  );
};

export default Settings;
