import React, { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { BookOpen, LayoutDashboard, LogOut, Menu, Moon, Search, Sun, User, X } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { ShortcutsHelpModal } from '@/components/ui/ShortcutsHelpModal';
import { Drawer } from '@/components/ui/Drawer';
import { Footer } from '@/components/layout/Footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('how-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('how-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-[var(--how-bg)] text-[var(--how-text)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[12px] focus:bg-[var(--how-accent)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-[#203B35]"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b border-[var(--how-border)] bg-[var(--how-bg)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="House of Why"
              className="h-9 w-auto object-contain"
            />
            <span className="font-bold text-[18px] tracking-tight text-[var(--how-text)]">
              House of Why
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[var(--how-border)] bg-[var(--how-bg-elevated)] text-[var(--how-text-muted)] hover:text-[var(--how-text)] transition-colors"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

          {!user && (
            <nav className="flex items-center gap-3 sm:gap-5 text-[14px] font-medium">
              <Link
                to="/catalog"
                className="text-[var(--how-text-muted)] hover:text-[var(--how-accent)] transition-colors px-2 py-2"
              >
                Courses
              </Link>
              <Link
                to="/login"
                className="text-[var(--how-text-muted)] hover:text-[var(--how-text)] transition-colors px-2 py-2"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="inline-flex min-h-[40px] items-center rounded-full bg-[#111111] px-5 py-2 text-[13px] font-bold text-white hover:bg-[var(--how-accent)] transition-colors"
              >
                Start Learning
              </Link>
            </nav>
          )}

          {user && (
            <>
              <nav aria-label="Main navigation" className="hidden md:flex items-center gap-5 text-[14px] font-medium">
                <button
                  type="button"
                  onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true }))}
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-[10px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] px-3 py-1.5 text-[13px] text-[var(--how-text-muted)] hover:border-[var(--how-border-strong)] hover:text-[var(--how-text)] transition-colors"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Search...</span>
                  <kbd className="font-mono-num text-[11px] text-[var(--how-text-subtle)]">⌘K</kbd>
                </button>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-[var(--how-text-muted)] hover:text-[var(--how-accent)] transition-colors"
                  activeProps={{ className: 'text-[var(--how-accent)] font-semibold' }}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  to="/catalog"
                  className="flex items-center gap-2 text-[var(--how-text-muted)] hover:text-[var(--how-accent)] transition-colors"
                  activeProps={{ className: 'text-[var(--how-accent)] font-semibold' }}
                >
                  <BookOpen className="h-4 w-4" />
                  Courses
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 text-[var(--how-text-muted)] hover:text-[var(--how-accent)] transition-colors"
                  activeProps={{ className: 'text-[var(--how-accent)] font-semibold' }}
                >
                  <User className="h-4 w-4" />
                  {profile?.full_name || 'Profile'}
                </Link>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="flex items-center gap-1.5 rounded-[12px] border border-[var(--how-border)] px-3 py-1.5 text-[13px] text-[var(--how-text-muted)] hover:border-[var(--how-border-strong)] hover:text-[var(--how-text)] transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Log out
                </button>
              </nav>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation"
                className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[8px] border border-[var(--how-border)] p-2 text-[var(--how-text)]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </>
          )}
          </div>
        </div>

        <Drawer
          open={Boolean(user && mobileOpen)}
          onOpenChange={setMobileOpen}
          title="Navigation"
          side="left"
          size="sm"
        >
          <nav aria-label="Mobile Navigation" className="space-y-1">
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center gap-3 rounded-[12px] px-3 text-[15px] font-medium text-[var(--how-text)] hover:bg-white"
            >
              <LayoutDashboard className="h-4 w-4 text-[var(--how-accent)]" />
              Dashboard
            </Link>
            <Link
              to="/catalog"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center gap-3 rounded-[12px] px-3 text-[15px] font-medium text-[var(--how-text)] hover:bg-white"
            >
              <BookOpen className="h-4 w-4 text-[var(--how-accent)]" />
              Courses
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center gap-3 rounded-[12px] px-3 text-[15px] font-medium text-[var(--how-text)] hover:bg-white"
            >
              <User className="h-4 w-4 text-[var(--how-accent)]" />
              Profile & Settings
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                signOut();
              }}
              className="flex min-h-[48px] w-full items-center gap-3 rounded-[12px] px-3 text-left text-[15px] font-medium text-[var(--how-text-muted)] hover:bg-[#203B35]"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </nav>
        </Drawer>
      </header>

      <main id="main-content" className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div key={pathname} className="how-page-enter">
          {children}
        </div>
      </main>
      <Footer />
      <CommandPalette />
      <ShortcutsHelpModal />
    </div>
  );
}
