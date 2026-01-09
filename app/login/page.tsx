'use client';

import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Helper function to translate error codes to readable messages
function getReadableError(error: any): string {
  if (!error) return 'An error occurred';
  
  const errorCode = error.code || '';
  const errorMessage = error.message || '';
  
  // Handle specific error codes
  if (errorCode === 'access_denied' || errorMessage.includes('access_denied')) {
    return 'Access denied. Please try again.';
  }
  
  if (errorCode === 'otp_expired' || errorMessage.includes('expired')) {
    return 'Magic link expired. Use email + password sign in for now.';
  }
  
  if (errorCode === 'email_not_confirmed' || errorMessage.toLowerCase().includes('email') && errorMessage.toLowerCase().includes('confirm')) {
    return 'Please verify your email first. Check your inbox and spam.';
  }
  
  if (errorCode === 'invalid_credentials' || errorMessage.toLowerCase().includes('invalid') && errorMessage.toLowerCase().includes('password')) {
    return 'Invalid email or password. Please try again.';
  }
  
  if (errorCode === 'user_not_found') {
    return 'No account found with this email. Please sign up first.';
  }
  
  if (errorCode === 'email_already_registered' || errorMessage.toLowerCase().includes('already registered')) {
    return 'An account with this email already exists. Please sign in instead.';
  }
  
  // Return the original message if it's already readable, otherwise return a generic message
  if (errorMessage && errorMessage.length < 100 && !errorMessage.includes('code')) {
    return errorMessage;
  }
  
  return 'An error occurred. Please try again.';
}

export default function LoginPage() {
  const [mode, setMode] = useState<'signin' | 'signup' | 'magic'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/app';
  const errorParam = searchParams.get('error');

  const supabase = createClient();

  // Show error from URL params if present
  useEffect(() => {
    if (errorParam) {
      setError(errorParam);
    }
  }, [errorParam]);

  const handleEmailPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (mode === 'signup') {
        // Step 1: Sign up
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        
        if (signUpError) throw signUpError;
        
        // Step 2: If we got a session, user is logged in immediately
        if (signUpData.session) {
          console.log('Signup success - session created:', signUpData.session.user.id);
          router.push(redirect);
          router.refresh();
          return;
        }
        
        // Step 3: If no session, immediately sign in to create one
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (signInError) {
          // If sign in fails, account was created but we can't log in
          setSuccess('Account created successfully. Please try signing in.');
          return;
        }
        
        if (signInData.session) {
          console.log('Signup + auto signin success - session created:', signInData.session.user.id);
          router.push(redirect);
          router.refresh();
          return;
        }
        
        // Fallback
        setSuccess('Account created successfully. Please try signing in.');
      } else {
        // Sign in with password
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) throw error;
        
        if (data.session) {
          console.log('Sign in success - session created:', data.session.user.id);
          router.push(redirect);
          router.refresh();
          return;
        }
        
        throw new Error('Sign in failed - no session created');
      }
    } catch (err: any) {
      setError(getReadableError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/app`,
        },
      });
      
      if (error) {
        // Handle magic link specific errors
        const errorCode = error.code || '';
        const errorMessage = error.message || '';
        
        if (errorCode === 'access_denied' || errorCode === 'otp_expired' || 
            errorMessage.includes('access_denied') || errorMessage.includes('expired')) {
          throw new Error('Magic link failed. Use email + password sign in for now.');
        }
        
        throw error;
      }
      
      setSuccess('Check your email to continue.');
    } catch (err: any) {
      setError(getReadableError(err));
    } finally {
      setLoading(false);
    }
  };

  // Debug panel (dev only)
  const hasSupabaseUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card>
          <h1 className="text-2xl font-bold mb-6 text-text">Welcome to ClosePath</h1>

          {/* Debug Panel (dev only) */}
          {isDev && (
            <div className="mb-4 p-3 bg-surface border border-border rounded-lg text-xs text-muted">
              <div className="font-mono">
                <div>NEXT_PUBLIC_SUPABASE_URL: {hasSupabaseUrl ? '✓ Defined' : '✗ Missing'}</div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-border">
            <button
              onClick={() => {
                setMode('signin');
                setError(null);
                setSuccess(null);
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                mode === 'signin'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-muted hover:text-text'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('signup');
                setError(null);
                setSuccess(null);
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                mode === 'signup'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-muted hover:text-text'
              }`}
            >
              Create Account
            </button>
            <button
              onClick={() => {
                setMode('magic');
                setError(null);
                setSuccess(null);
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                mode === 'magic'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-muted hover:text-text'
              }`}
            >
              Magic Link
            </button>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-accent/10 border border-accent/50 rounded-lg text-accent text-sm">
              {success}
            </div>
          )}

          {/* Forms */}
          {mode === 'magic' ? (
            <form onSubmit={handleMagicLink} className="space-y-4">
              <Input
                type="email"
                label="Email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Sending...' : 'Send Magic Link'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleEmailPassword} className="space-y-4">
              <Input
                type="email"
                label="Email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <Input
                type="password"
                label="Password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading
                  ? mode === 'signup'
                    ? 'Creating...'
                    : 'Signing in...'
                  : mode === 'signup'
                  ? 'Create Account'
                  : 'Sign In'}
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
