
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { signUpSchema, signInSchema, sanitizeContent } from '@/lib/validation';
import { useSecurityContext } from '@/contexts/SecurityContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attemptCount, setAttemptCount] = useState(0);
  
  const { signIn, signUp, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { reportSecurityIssue } = useSecurityContext();

  // Redirect authenticated users
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Rate limiting for auth attempts
  useEffect(() => {
    if (attemptCount > 5) {
      reportSecurityIssue('excessive_auth_attempts', { count: attemptCount });
      toast({
        title: "Too many attempts",
        description: "Please wait before trying again.",
        variant: "destructive"
      });
    }
  }, [attemptCount, reportSecurityIssue, toast]);

  const validateForm = () => {
    // Reset previous errors
    setErrors({});
    
    const formData = isLogin 
      ? { email: email.trim(), password }
      : { 
          email: email.trim(), 
          password, 
          fullName: sanitizeContent(fullName.trim()) 
        };
    
    const schema = isLogin ? signInSchema : signUpSchema;
    const result = schema.safeParse(formData);
    
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((error) => {
        if (error.path[0]) {
          fieldErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(fieldErrors);
      
      // Report validation failures for security monitoring
      reportSecurityIssue('validation_failure', { 
        errors: result.error.errors,
        formType: isLogin ? 'login' : 'signup'
      });
      
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Rate limiting check
    if (attemptCount > 5) {
      return;
    }
    
    if (!validateForm()) {
      setAttemptCount(prev => prev + 1);
      return;
    }
    
    setLoading(true);
    setAttemptCount(prev => prev + 1);

    try {
      if (isLogin) {
        const { error } = await signIn(email.trim(), password);
        if (error) {
          console.error('Login error:', error);
          reportSecurityIssue('failed_auth_attempt', { 
            type: 'login',
            email: email.trim(),
            error: error.message
          });
          
          toast({
            title: "Login failed",
            description: error.message,
            variant: "destructive"
          });
        } else {
          toast({
            title: "Welcome back!",
            description: "You've been logged in successfully."
          });
          setAttemptCount(0); // Reset on success
        }
      } else {
        const { error } = await signUp(email.trim(), password, sanitizeContent(fullName.trim()));
        if (error) {
          console.error('Sign up error:', error);
          reportSecurityIssue('failed_auth_attempt', { 
            type: 'signup',
            email: email.trim(),
            error: error.message
          });
          
          toast({
            title: "Sign up failed",
            description: error.message,
            variant: "destructive"
          });
        } else {
          toast({
            title: "Account created!",
            description: "Welcome! Let's set up your profile."
          });
          setAttemptCount(0); // Reset on success
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      reportSecurityIssue('auth_system_error', { error: String(error) });
      
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Prevent form submission if too many attempts
  const isBlocked = attemptCount > 5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to home
          </Link>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome back' : 'Start Your Journey'}
            </h1>
            <p className="text-gray-600">
              {isLogin 
                ? 'Sign in to your CareerAI Pro account' 
                : 'Create your account and unlock AI-powered career development'
              }
            </p>
          </div>
        </div>

        <Card className="p-8 shadow-lg border-0 bg-white">
          {isBlocked && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">
                Too many failed attempts. Please wait before trying again.
              </p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required={!isLogin}
                  className="h-12"
                  disabled={isBlocked}
                  maxLength={100}
                />
                {errors.fullName && (
                  <p className="text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="h-12"
                disabled={isBlocked}
                maxLength={254}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="h-12 pr-12"
                  disabled={isBlocked}
                  maxLength={128}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-12 w-12 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isBlocked}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </Button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-openai-green hover:bg-openai-green/90 text-white font-semibold"
              disabled={loading || isBlocked}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isLogin ? 'Signing in...' : 'Creating account...'}</span>
                </div>
              ) : (
                isLogin ? 'Sign In' : 'Start Your Journey'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isLogin ? "New to CareerAI Pro?" : "Already have an account?"}
              <Button
                variant="link"
                className="p-0 ml-1 text-openai-green hover:text-openai-green/80"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                  setEmail('');
                  setPassword('');
                  setFullName('');
                  setAttemptCount(0); // Reset attempts when switching forms
                }}
                disabled={isBlocked}
              >
                {isLogin ? 'Start your journey' : 'Sign in'}
              </Button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
