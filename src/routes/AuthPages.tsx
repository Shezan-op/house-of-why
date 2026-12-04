import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Eye, EyeOff } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }
    setLoading(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    navigate({ to: '/dashboard' });
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        <h1 className="text-[28px] font-bold text-[var(--how-text)]">Sign in</h1>
        <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
          Continue your House of Why learning journey.
        </p>

        {error && (
          <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-[13px] font-medium text-[var(--how-text)]">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-[13px] font-medium text-[var(--how-text)]">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 pr-11 text-[15px] text-[var(--how-text)]"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--how-text-muted)] hover:text-[var(--how-text)]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60 transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-[13px] text-[var(--how-text-muted)]">
          <Link to="/forgot-password" className="hover:text-[var(--how-accent)]">
            Forgot password?
          </Link>
          <Link to="/signup" className="text-[var(--how-accent)] font-medium hover:underline">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!isSupabaseConfigured) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }
    setLoading(true);
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: { full_name: fullName.trim() },
      },
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (data.session) {
      navigate({ to: '/dashboard' });
    } else {
      setMessage('Account created. Please check your email to verify your address before signing in.');
    }
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        <h1 className="text-[28px] font-bold text-[var(--how-text)]">Create account</h1>
        <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
          Start building independent thinking and writing skills.
        </p>

        {error && (
          <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-4 rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3 text-[13px] text-[var(--how-accent)]">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="signup-name" className="block text-[13px] font-medium text-[var(--how-text)]">
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="signup-email" className="block text-[13px] font-medium text-[var(--how-text)]">
              Email address
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="signup-password" className="block text-[13px] font-medium text-[var(--how-text)]">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
              placeholder="At least 6 characters"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60 transition-colors"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-[13px] text-[var(--how-text-muted)]">
          Already have an account?{' '}
          <Link to="/login" className="text-[var(--how-accent)] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (err) setError(err.message);
    else setMessage('If an account exists for that email, a password reset link has been sent.');
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        <h1 className="text-[28px] font-bold text-[var(--how-text)]">Reset password</h1>
        <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
          Enter your email to receive a recovery link.
        </p>
        {error && <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">{error}</div>}
        {message && <div className="mt-4 rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3 text-[13px] text-[var(--how-accent)]">{message}</div>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="reset-email" className="block text-[13px] font-medium text-[var(--how-text)]">
              Email address
            </label>
            <input
              id="reset-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)]"
          >
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
        <p className="mt-6 text-center text-[13px]">
          <Link to="/login" className="text-[var(--how-accent)] hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}

export function AuthCallbackPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data, error: err }) => {
      if (err) {
        setError(err.message);
        return;
      }
      if (data.session) {
        navigate({ to: '/dashboard' });
      } else {
        navigate({ to: '/login' });
      }
    });
  }, [navigate]);

  return (
    <div className="mx-auto max-w-md py-12 text-center">
      {error ? (
        <div role="alert" className="rounded-[12px] border border-red-400/40 bg-red-950/40 p-4 text-[14px] text-red-200">
          {error}
        </div>
      ) : (
        <p className="text-[15px] text-[var(--how-text-muted)]">Completing authentication...</p>
      )}
    </div>
  );
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (err) setError(err.message);
    else navigate({ to: '/dashboard' });
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        <h1 className="text-[28px] font-bold text-[var(--how-text)]">Set new password</h1>
        {error && <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">{error}</div>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="new-password" className="block text-[13px] font-medium text-[var(--how-text)]">
              New password
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35]"
          >
            {loading ? 'Updating...' : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
}
