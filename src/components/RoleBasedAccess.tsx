
import React from 'react';
import { useEnhancedAuth } from '@/contexts/EnhancedAuthContext';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface RoleBasedAccessProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  requiredPermissions?: string[];
  fallback?: React.ReactNode;
}

const RoleBasedAccess: React.FC<RoleBasedAccessProps> = ({
  children,
  allowedRoles = [],
  requiredPermissions = [],
  fallback
}) => {
  const { userRole, hasPermission } = useEnhancedAuth();

  // Check role access
  const hasRoleAccess = allowedRoles.length === 0 || (userRole && allowedRoles.includes(userRole));
  
  // Check permission access
  const hasPermissionAccess = requiredPermissions.length === 0 || 
    requiredPermissions.every(permission => hasPermission(permission));

  if (!hasRoleAccess || !hasPermissionAccess) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <Card className="p-6 text-center">
        <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Access Restricted</h3>
        <p className="text-gray-600">
          You don't have permission to access this content. 
          {allowedRoles.length > 0 && (
            <span className="block mt-2">
              Required role: {allowedRoles.join(' or ')}
            </span>
          )}
          {requiredPermissions.length > 0 && (
            <span className="block mt-2">
              Required permissions: {requiredPermissions.join(', ')}
            </span>
          )}
        </p>
      </Card>
    );
  }

  return <>{children}</>;
};

export default RoleBasedAccess;
