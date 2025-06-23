
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { SecurityValidator, RateLimiter } from '@/utils/enhancedValidation';

interface UserRole {
  id: string;
  user_id: string;
  role: 'user' | 'recruiter' | 'admin';
  created_at: string;
}

interface EnhancedAuthContextType {
  user: User | null;
  session: Session | null;
  userRole: string | null;
  loading: boolean;
  secureSignUp: (email: string, password: string, fullName?: string, role?: string) => Promise<{ error: any }>;
  secureSignIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  switchUserMode: (newMode: string) => Promise<void>;
  hasPermission: (permission: string) => boolean;
  isBlocked: boolean;
  blockTimeRemaining: number;
}

const EnhancedAuthContext = createContext<EnhancedAuthContextType | undefined>(undefined);

const authRateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes
const signupRateLimiter = new RateLimiter(3, 60 * 60 * 1000); // 3 signups per hour

export const useEnhancedAuth = () => {
  const context = useContext(EnhancedAuthContext);
  if (context === undefined) {
    throw new Error('useEnhancedAuth must be used within an EnhancedAuthProvider');
  }
  return context;
};

export const EnhancedAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTimeRemaining, setBlockTimeRemaining] = useState(0);

  const getClientIdentifier = () => {
    return `${navigator.userAgent}_${window.location.hostname}`;
  };

  const fetchUserRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching user role:', error);
        return 'user'; // Default fallback
      }

      return data?.role || 'user';
    } catch (error) {
      console.error('Error in fetchUserRole:', error);
      return 'user';
    }
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          setTimeout(async () => {
            const role = await fetchUserRole(session.user.id);
            setUserRole(role);
          }, 0);
        } else {
          setUserRole(null);
        }
        
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        setTimeout(async () => {
          const role = await fetchUserRole(session.user.id);
          setUserRole(role);
        }, 0);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const secureSignUp = async (email: string, password: string, fullName?: string, role: string = 'user') => {
    const identifier = getClientIdentifier();
    
    // Rate limiting check
    if (signupRateLimiter.isRateLimited(identifier)) {
      setIsBlocked(true);
      return { error: { message: 'Too many signup attempts. Please try again later.' } };
    }

    // Input validation
    const emailValidation = SecurityValidator.validateAndSanitize(email, 'email');
    if (!emailValidation.isValid) {
      return { error: { message: 'Invalid email format or potentially harmful content detected.' } };
    }

    if (!password || password.length < 8) {
      return { error: { message: 'Password must be at least 8 characters long.' } };
    }

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
    if (!passwordPattern.test(password)) {
      return { error: { message: 'Password must contain uppercase, lowercase, numbers, and special characters.' } };
    }

    try {
      const redirectUrl = `${window.location.origin}/dashboard`;
      
      const { error } = await supabase.auth.signUp({
        email: emailValidation.sanitized,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            full_name: fullName?.trim(),
            user_role: role
          }
        }
      });
      
      if (error) {
        console.log('Signup error:', error.message);
      }
      
      return { error };
    } catch (error) {
      console.error('Sign up error:', error);
      return { error: { message: 'An unexpected error occurred during sign up' } };
    }
  };

  const secureSignIn = async (email: string, password: string) => {
    const identifier = getClientIdentifier();
    
    if (authRateLimiter.isRateLimited(identifier)) {
      setIsBlocked(true);
      return { error: { message: 'Too many sign-in attempts. Please try again later.' } };
    }

    // Input validation
    const emailValidation = SecurityValidator.validateAndSanitize(email, 'email');
    if (!emailValidation.isValid) {
      return { error: { message: 'Invalid email format.' } };
    }
      
    if (!password) {
      return { error: { message: 'Password is required' } };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: emailValidation.sanitized,
        password
      });
      
      if (error) {
        console.log('Sign in error:', error.message);
      } else {
        authRateLimiter.reset(identifier);
      }
      
      return { error };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error: { message: 'An unexpected error occurred during sign in' } };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setUserRole(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const switchUserMode = async (newMode: string) => {
    if (!user) return;
    
    // Validate the new mode
    const validModes = ['user', 'recruiter', 'admin'];
    if (!validModes.includes(newMode)) {
      throw new Error('Invalid user mode');
    }

    try {
      // Check if user already has this role
      const { data: existingRole } = await supabase
        .from('user_roles')
        .select('id')
        .eq('user_id', user.id)
        .eq('role', newMode)
        .single();

      if (!existingRole) {
        // Insert new role
        const { error } = await supabase
          .from('user_roles')
          .insert({
            user_id: user.id,
            role: newMode as any
          });

        if (error) {
          console.error('Error adding role:', error);
          return;
        }
      }

      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ user_mode: newMode as any })
        .eq('id', user.id);

      if (profileError) {
        console.error('Error updating profile:', profileError);
        return;
      }

      setUserRole(newMode);
    } catch (error) {
      console.error('Error switching user mode:', error);
    }
  };

  const hasPermission = (permission: string): boolean => {
    if (!userRole) return false;
    
    const permissions: Record<string, string[]> = {
      'user': ['view_jobs', 'apply_jobs', 'save_jobs'],
      'recruiter': ['view_jobs', 'create_jobs', 'manage_own_jobs', 'view_candidates'],
      'admin': ['view_jobs', 'create_jobs', 'manage_all_jobs', 'manage_users', 'view_analytics']
    };

    return permissions[userRole]?.includes(permission) || false;
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isBlocked) {
      interval = setInterval(() => {
        const identifier = getClientIdentifier();
        if (!authRateLimiter.isRateLimited(identifier)) {
          setIsBlocked(false);
          setBlockTimeRemaining(0);
        } else {
          setBlockTimeRemaining(prev => Math.max(0, prev - 1000));
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isBlocked]);

  const value = {
    user,
    session,
    userRole,
    loading,
    secureSignUp,
    secureSignIn,
    signOut,
    switchUserMode,
    hasPermission,
    isBlocked,
    blockTimeRemaining
  };

  return (
    <EnhancedAuthContext.Provider value={value}>
      {children}
    </EnhancedAuthContext.Provider>
  );
};
