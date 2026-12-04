import React from 'react';
import { Link } from '@tanstack/react-router';
import { ALL_COURSES } from '@content/index';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--how-border)] bg-[var(--how-bg)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="House of Why" className="h-7 w-auto object-contain" />
              <span className="font-bold text-[16px] text-[var(--how-text)]">House of Why</span>
            </div>
            <p className="max-w-xs text-[13px] leading-[1.6] text-[var(--how-text-muted)]">
              Never stop asking why. Text-first mastery courses built to develop independent thinking and writing skill.
            </p>
          </div>

          <nav aria-label="Footer Courses" className="space-y-3">
            <h3 className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
              Programmes
            </h3>
            <ul className="space-y-2 text-[13px] text-[var(--how-text-muted)]">
              {ALL_COURSES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/courses/$courseSlug"
                    params={{ courseSlug: c.slug }}
                    className="hover:text-[var(--how-accent)] transition-colors"
                  >
                    {c.shortTitle || c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer Platform" className="space-y-3">
            <h3 className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
              Platform
            </h3>
            <ul className="space-y-2 text-[13px] text-[var(--how-text-muted)]">
              <li>
                <Link to="/catalog" className="hover:text-[var(--how-accent)] transition-colors">
                  Course Catalog
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[var(--how-accent)] transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[var(--how-accent)] transition-colors">
                  Profile & Settings
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-[var(--how-border)] pt-6 flex flex-wrap items-center justify-between gap-4 font-mono-num text-[12px] text-[var(--how-text-subtle)]">
          <span>© {year} House of Why. All rights reserved.</span>
          <span>Never stop asking why.</span>
        </div>
      </div>
    </footer>
  );
}
