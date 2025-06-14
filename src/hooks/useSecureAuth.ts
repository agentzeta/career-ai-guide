
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { RateLimiter, logSecurityEvent } from '@/lib/security';

const authRateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes

export const useSecureAuth = () => {
  const { user, signIn, signUp, signOut } = useAuth();
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTimeRemaining, setBlockTimeRemaining] = useState(0);

  const getClientIdentifier = () => {
    return `${navigator.userAgent}_${window.location.hostname}`;
  };

  const secureSignIn = async (email: string, password: string) => {
    const identifier = getClientIdentifier();
    
    if (authRateLimiter.isRateLimited(identifier)) {
      setIsBlocked(true);
      logSecurityEvent('RATE_LIMIT_EXCEEDED', { 
        action: 'sign_in', 
        identifier,
        timestamp: new Date().toISOString()
      });
      throw new Error('Too many sign-in attempts. Please try again later.');
    }

    try {
      const result = await signIn(email, password);
      
      if (result.error) {
        logSecurityEvent('SIGN_IN_FAILED', {
          email,
          error: result.error.message,
          timestamp: new Date().toISOString()
        });
      } else {
        authRateLimiter.reset(identifier);
        logSecurityEvent('SIGN_IN_SUCCESS', {
          email,
          timestamp: new Date().toISOString()
        });
      }
      
      return result;
    } catch (error) {
      logSecurityEvent('SIGN_IN_ERROR', {
        email,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
      throw error;
    }
  };

  const secureSignUp = async (email: string, password: string) => {
    const identifier = getClientIdentifier();
    
    if (authRateLimiter.isRateLimited(identifier)) {
      setIsBlocked(true);
      logSecurityEvent('RATE_LIMIT_EXCEEDED', { 
        action: 'sign_up', 
        identifier,
        timestamp: new Date().toISOString()
      });
      throw new Error('Too many sign-up attempts. Please try again later.');
    }

    try {
      const result = await signUp(email, password);
      
      if (result.error) {
        logSecurityEvent('SIGN_UP_FAILED', {
          email,
          error: result.error.message,
          timestamp: new Date().toISOString()
        });
      } else {
        logSecurityEvent('SIGN_UP_SUCCESS', {
          email,
          timestamp: new Date().toISOString()
        });
      }
      
      return result;
    } catch (error) {
      logSecurityEvent('SIGN_UP_ERROR', {
        email,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
      throw error;
    }
  };

  const secureSignOut = async () => {
    try {
      await signOut();
      logSecurityEvent('SIGN_OUT_SUCCESS', {
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      logSecurityEvent('SIGN_OUT_ERROR', {
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
      throw error;
    }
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

  return {
    user,
    signIn: secureSignIn,
    signUp: secureSignUp,
    signOut: secureSignOut,
    isBlocked,
    blockTimeRemaining
  };
};
