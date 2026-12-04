import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/features/auth/AuthContext';
import { useLearningData } from '@/features/learning/useCourseData';
import { toast } from '@/components/ui/Toast';
import { Badge } from '@/components/ui/Badge';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';

export function ProfilePage() {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const { courses, refresh } = useLearningData();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [newEmail, setNewEmail] = useState(user?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.slug || '');
  const [confirmResetCourse, setConfirmResetCourse] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [confirmSignOutOthers, setConfirmSignOutOthers] = useState(false);
  const [revokingOthers, setRevokingOthers] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (profile?.full_name !== undefined) setFullName(profile.full_name);
  }, [profile?.full_name]);

  React.useEffect(() => {
    if (user?.email) setNewEmail(user.email);
  }, [user?.email]);

  const isNameDirty = fullName.trim() !== (profile?.full_name ?? '');

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isNameDirty) return;
    setErrorMsg('');
    setStatusMsg('');
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName.trim(), updated_at: new Date().toISOString() })
      .eq('id', user.id);
    if (error) setErrorMsg(error.message);
    else {
      await refreshProfile();
      setStatusMsg('Name updated.');
      toast({ title: 'Name updated', variant: 'success' });
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    const { error } = await supabase.auth.updateUser({ email: newEmail.trim() });
    if (error) setErrorMsg(error.message);
    else setStatusMsg('Confirmation link sent to your new email address.');
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setErrorMsg(error.message);
    } else {
      setNewPassword('');
      setConfirmPassword('');
      setStatusMsg('Password updated.');
      toast({ title: 'Password updated', variant: 'success' });
    }
  };

  const handleSignOutOthers = async () => {
    setRevokingOthers(true);
    const { error } = await supabase.auth.signOut({ scope: 'others' });
    setRevokingOthers(false);
    setConfirmSignOutOthers(false);
    if (error) {
      setErrorMsg(error.message);
    } else {
      toast({ title: 'Signed out of all other sessions', variant: 'success' });
    }
  };

  const handleResetCourse = async () => {
    if (!selectedCourse) return;
    setErrorMsg('');
    setStatusMsg('');
    const { error } = await supabase.rpc('reset_course_progress', {
      p_course_id: selectedCourse,
    });
    if (error) setErrorMsg(error.message);
    else {
      await refresh();
      setStatusMsg('Course progress reset to zero.');
    }
  };

  const handleResetAll = async () => {
    setErrorMsg('');
    setStatusMsg('');
    const { error } = await supabase.rpc('reset_all_progress');
    if (error) setErrorMsg(error.message);
    else {
      await refresh();
      setStatusMsg('All course progress has been reset.');
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'DELETE') {
      setErrorMsg('Type DELETE to confirm account deletion.');
      return;
    }
    setErrorMsg('');
    const { error } = await supabase.functions.invoke('delete-account');
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    await signOut();
    navigate({ to: '/login' });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
          Account
        </span>
        <h1 className="mt-1 text-[32px] font-extrabold text-[var(--how-text)]">Profile & Settings</h1>
      </div>

      {statusMsg && (
        <div role="status" aria-live="polite" className="rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3 text-[13px] text-[var(--how-accent)]">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div role="alert" className="rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleUpdateName} className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
        <h2 className="text-[18px] font-bold">Personal Details</h2>
        <div>
          <label htmlFor="profile-name" className="block text-[13px] font-medium">Full Name</label>
          <input
            id="profile-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px]"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={!isNameDirty}
            className="min-h-[44px] rounded-[16px] bg-[var(--how-accent)] px-5 py-2 text-[14px] font-bold text-[#203B35] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Name
          </button>
          {isNameDirty && (
            <button
              type="button"
              onClick={() => setFullName(profile?.full_name ?? '')}
              className="min-h-[44px] rounded-[16px] border border-[var(--how-border)] px-4 py-2 text-[14px] font-semibold text-[var(--how-text-muted)]"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <form onSubmit={handleUpdateEmail} className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
        <h2 className="text-[18px] font-bold">Email Address</h2>
        <div>
          <label htmlFor="profile-email" className="block text-[13px] font-medium">Email</label>
          <input
            id="profile-email"
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px]"
          />
        </div>
        <button type="submit" className="rounded-[16px] border border-[var(--how-border)] px-5 py-2 text-[14px] font-bold text-[var(--how-text)]">
          Update Email
        </button>
      </form>

      <form onSubmit={handleUpdatePassword} className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
        <h2 className="text-[18px] font-bold">Security — Change Password</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sec-new-pw" className="block text-[13px] font-medium">New Password</label>
            <input
              id="sec-new-pw"
              type="password"
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px]"
              placeholder="At least 6 characters"
            />
          </div>
          <div>
            <label htmlFor="sec-confirm-pw" className="block text-[13px] font-medium">Confirm Password</label>
            <input
              id="sec-confirm-pw"
              type="password"
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3.5 py-2.5 text-[15px]"
              placeholder="Repeat new password"
            />
          </div>
        </div>
        <button type="submit" className="min-h-[44px] rounded-[16px] border border-[var(--how-border)] px-5 py-2 text-[14px] font-bold text-[var(--how-text)]">
          Update Password
        </button>
      </form>

      <div className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-bold">Active Sessions</h2>
            <p className="text-[13px] text-[var(--how-text-muted)]">
              Manage your current session and sign out of other devices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmSignOutOthers(true)}
            className="min-h-[44px] rounded-[12px] border border-[var(--how-border)] px-4 py-2 text-[13px] font-bold text-[var(--how-text)] hover:border-[var(--how-border-strong)]"
          >
            Sign out all other devices
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold text-[var(--how-text)]">
                Current Browser Session
              </span>
              <Badge variant="accent">Current session</Badge>
            </div>
            <p className="font-mono-num text-[12px] text-[var(--how-text-subtle)]">
              {typeof navigator !== 'undefined' ? navigator.platform : 'Web'} · Active now
            </p>
          </div>
        </div>
      </div>

      <ConfirmationDialog
        open={confirmSignOutOthers}
        onCancel={() => setConfirmSignOutOthers(false)}
        onConfirm={handleSignOutOthers}
        title="Sign out of all other sessions?"
        description="This will revoke access on all other browsers and devices while keeping your current session active."
        confirmLabel="Sign out other devices"
        busy={revokingOthers}
      />

      <div className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
        <h2 className="text-[18px] font-bold">Reset Learning Progress</h2>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="rounded-[12px] border border-[var(--how-border)] bg-[#203B35] px-3 py-2 text-[14px]"
          >
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
          {!confirmResetCourse ? (
            <button
              type="button"
              onClick={() => setConfirmResetCourse(true)}
              className="min-h-[44px] rounded-[16px] border border-[var(--how-border)] px-4 py-2 text-[13px] font-bold"
            >
              Reset Selected Course
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmResetCourse(false);
                  handleResetCourse();
                }}
                className="min-h-[44px] rounded-[16px] bg-red-500/80 px-4 py-2 text-[13px] font-bold text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetCourse(false)}
                className="min-h-[44px] rounded-[16px] border border-[var(--how-border)] px-3 py-2 text-[13px]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
        <div className="pt-2 border-t border-[var(--how-border)]">
          {!confirmResetAll ? (
            <button
              type="button"
              onClick={() => setConfirmResetAll(true)}
              className="min-h-[44px] rounded-[16px] border border-red-400/50 px-4 py-2 text-[13px] font-bold text-red-200 hover:bg-red-950/40"
            >
              Reset All Courses
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmResetAll(false);
                  handleResetAll();
                }}
                className="min-h-[44px] rounded-[16px] bg-red-500/80 px-4 py-2 text-[13px] font-bold text-white"
              >
                Confirm Reset All
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetAll(false)}
                className="min-h-[44px] rounded-[16px] border border-[var(--how-border)] px-3 py-2 text-[13px]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[16px] border border-red-400/40 bg-red-950/20 p-6 space-y-4">
        <h2 className="text-[18px] font-bold text-red-200">Delete Account</h2>
        <p className="text-[14px] text-[var(--how-text-muted)]">
          This permanently deletes your profile, enrollments, and all assignment submissions. Type <strong>DELETE</strong> to confirm.
        </p>
        <input
          type="text"
          value={deleteConfirm}
          onChange={(e) => setDeleteConfirm(e.target.value)}
          placeholder="Type DELETE"
          className="w-full rounded-[12px] border border-red-400/40 bg-[#203B35] px-3.5 py-2 text-[14px]"
        />
        <button
          type="button"
          onClick={handleDeleteAccount}
          className="rounded-[16px] bg-red-500/80 px-5 py-2.5 text-[14px] font-bold text-white hover:bg-red-500"
        >
          Permanently Delete Account
        </button>
      </div>
    </div>
  );
}
