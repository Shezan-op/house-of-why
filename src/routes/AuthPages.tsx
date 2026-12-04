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
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const sendReset = async () => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(normalized, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    setSent(true);
    setCooldown(60);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendReset();
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        {sent ? (
          <div className="space-y-4" role="status" aria-live="polite">
            <h1 className="text-[28px] font-bold text-[var(--how-text)]">Check your email</h1>
            <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">
              If an account exists for <strong className="text-[var(--how-text)]">{email.trim().toLowerCase()}</strong>, a password reset link has been sent.
            </p>
            <button
              type="button"
              disabled={cooldown > 0 || loading}
              onClick={sendReset}
              className="min-h-[44px] w-full rounded-[16px] border border-[var(--how-border)] px-6 py-3 text-[14px] font-bold text-[var(--how-text)] disabled:opacity-50"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend reset link'}
            </button>
            <p className="pt-2 text-center text-[13px]">
              <Link to="/login" className="text-[var(--how-accent)] hover:underline">Back to Sign In</Link>
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-[28px] font-bold text-[var(--how-text)]">Reset password</h1>
            <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
              Enter your email to receive a recovery link.
            </p>
            {error && <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">{error}</div>}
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
                  className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[16px] text-[var(--how-text)]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="min-h-[44px] w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60"
              >
                {loading ? 'Sending...' : 'Send reset link'}
              </button>
            </form>
            <p className="mt-6 text-center text-[13px]">
              <Link to="/login" className="text-[var(--how-accent)] hover:underline">Back to Sign In</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function EmailVerificationPage() {
  const navigate = useNavigate();
  const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const email = params.get('email') || '';
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [cooldown, setCooldown] = useState(60);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[idx] = '';
      setDigits(next);
      return;
    }
    if (clean.length > 1) {
      const next = [...digits];
      clean.slice(0, 6).split('').forEach((ch, i) => {
        if (idx + i < 6) next[idx + i] = ch;
      });
      setDigits(next);
      const focusIdx = Math.min(5, idx + clean.length);
      inputRefs.current[focusIdx]?.focus();
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = digits.join('');
    if (token.length < 6) {
      setError('Please enter all 6 digits.');
      return;
    }
    setError('');
    setVerifying(true);
    const { error: err } = await supabase.auth.verifyOtp({ email, token, type: 'signup' });
    setVerifying(false);
    if (err) setError(err.message);
    else navigate({ to: '/dashboard' });
  };

  const handleResend = async () => {
    if (cooldown > 0 || !email) return;
    setError('');
    const { error: err } = await supabase.auth.resend({ type: 'signup', email });
    if (err) setError(err.message);
    else {
      setCooldown(60);
      setStatus('A new verification code has been sent.');
    }
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8 space-y-5">
        <div>
          <h1 className="text-[28px] font-bold text-[var(--how-text)]">Verify your email</h1>
          <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
            We sent a verification link and 6-digit code to{' '}
            <strong className="text-[var(--how-text)]">{email || 'your email'}</strong>.
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
            {error}
          </div>
        )}
        {status && (
          <div role="status" aria-live="polite" className="rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3 text-[13px] text-[var(--how-accent)]">
            {status}
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-5">
          <div className="grid grid-cols-6 gap-2">
            {digits.map((d, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                maxLength={6}
                aria-label={`Digit ${idx + 1} of 6`}
                value={d}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="h-12 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] text-center font-mono-num text-[18px] font-bold text-[var(--how-text)] focus:border-[var(--how-accent)]"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={verifying}
            className="min-h-[44px] w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60"
          >
            {verifying ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>

        <div className="flex items-center justify-between text-[13px] text-[var(--how-text-muted)]">
          <button
            type="button"
            disabled={cooldown > 0}
            onClick={handleResend}
            className="font-medium text-[var(--how-accent)] disabled:opacity-50"
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
          </button>
          <Link to="/signup" className="hover:text-[var(--how-text)]">
            Use a different email
          </Link>
        </div>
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
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength =
    password.length === 0
      ? ''
      : password.length < 6
      ? 'Too short (min 6 characters)'
      : password.length >= 10 && /[A-Z]/.test(password) && /\d/.test(password)
      ? 'Strong'
      : 'Fair';

  const mismatch = confirmTouched && confirm.length > 0 && password !== confirm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmTouched(true);
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    setPassword('');
    setConfirm('');
    setSuccess(true);
    window.setTimeout(() => navigate({ to: '/login' }), 1500);
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        {success ? (
          <div role="status" aria-live="polite" className="space-y-3 text-center">
            <h1 className="text-[28px] font-bold text-[var(--how-text)]">Password updated</h1>
            <p className="text-[14px] text-[var(--how-text-muted)]">
              Redirecting you to Sign In...
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-[28px] font-bold text-[var(--how-text)]">Set new password</h1>
            {error && (
              <div role="alert" className="mt-4 rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200 space-y-2">
                <p>{error}</p>
                <Link to="/forgot-password" className="inline-block font-bold text-[var(--how-accent)] hover:underline">
                  Request a new reset link
                </Link>
              </div>
            )}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="new-password" className="block text-[13px] font-medium text-[var(--how-text)]">
                  New password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="new-password"
                    type={showPw ? 'text' : 'password'}
                    required
                    minLength={6}
                    aria-describedby="pw-strength"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 pr-11 text-[16px] text-[var(--how-text)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--how-text-muted)]"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {strength && (
                  <p id="pw-strength" className="mt-1 font-mono-num text-[12px] text-[var(--how-accent)]">
                    Strength: {strength}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="confirm-password" className="block text-[13px] font-medium text-[var(--how-text)]">
                  Confirm password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="confirm-password"
                    type={showConfirm ? 'text' : 'password'}
                    required
                    aria-invalid={mismatch || undefined}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    onBlur={() => setConfirmTouched(true)}
                    className="w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 pr-11 text-[16px] text-[var(--how-text)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--how-text-muted)]"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {mismatch && (
                  <p className="mt-1 text-[12px] text-red-300">Passwords do not match.</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="min-h-[44px] w-full rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] disabled:opacity-60"
              >
                {loading ? 'Updating...' : 'Reset password'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
