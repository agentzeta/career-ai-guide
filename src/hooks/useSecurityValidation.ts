
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useSecurityValidation = (requireAuth: boolean = true) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && requireAuth && !user) {
      navigate('/auth');
    }
  }, [user, loading, requireAuth, navigate]);

  return {
    isAuthenticated: !!user,
    isLoading: loading,
    user
  };
};

export const useServerSideAuth = () => {
  const { user, session } = useAuth();
  
  const validateSession = () => {
    if (!user || !session) {
      throw new Error('Authentication required');
    }
    return { user, session };
  };

  return { validateSession, isAuthenticated: !!user };
};
