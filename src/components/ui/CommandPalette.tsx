import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { ALL_COURSES } from '@content/index';

interface CommandItem {
  id: string;
  title: string;
  group: 'Pages' | 'Courses';
  onSelect: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();

  const items: CommandItem[] = useMemo(() => {
    const pages: CommandItem[] = [
      { id: 'home', title: 'Home', group: 'Pages', onSelect: () => navigate({ to: '/' }) },
      { id: 'dashboard', title: 'Dashboard', group: 'Pages', onSelect: () => navigate({ to: '/dashboard' }) },
      { id: 'catalog', title: 'Course Catalog', group: 'Pages', onSelect: () => navigate({ to: '/catalog' }) },
      { id: 'profile', title: 'Profile & Settings', group: 'Pages', onSelect: () => navigate({ to: '/profile' }) },
    ];
    const courses: CommandItem[] = ALL_COURSES.map((c) => ({
      id: `course-${c.slug}`,
      title: c.title,
      group: 'Courses',
      onSelect: () => navigate({ to: '/courses/$courseSlug', params: { courseSlug: c.slug } }),
    }));
    return [...pages, ...courses];
  }, [navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.title.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handleGlobalKey);
    return () => document.removeEventListener('keydown', handleGlobalKey);
  }, []);

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery('');
      prevFocusRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
      setOpen(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div className="fixed inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onKeyDown={handleKeyDown}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-[20px] border border-[var(--how-border-strong)] bg-[var(--how-bg-elevated)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--how-border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--how-text-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-results"
            aria-activedescendant={filtered[activeIndex]?.id}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page or course..."
            className="w-full bg-transparent text-[15px] text-[var(--how-text)] placeholder:text-[var(--how-text-subtle)] focus:outline-none"
          />
          <kbd className="rounded-[6px] border border-[var(--how-border)] px-2 py-0.5 font-mono-num text-[11px] text-[var(--how-text-subtle)]">
            Esc
          </kbd>
        </div>

        <ul id="cmd-results" role="listbox" className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <li className="py-8 text-center text-[14px] text-[var(--how-text-muted)]">
              No results for "{query}"
            </li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.id} id={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      item.onSelect();
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-[10px] px-3 py-2.5 text-left text-[14px] transition-colors ${
                      active
                        ? 'bg-[#203B35] text-[var(--how-accent)] font-semibold'
                        : 'text-[var(--how-text)] hover:bg-[#203B35]/60'
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    <span className="ml-2 shrink-0 font-mono-num text-[11px] text-[var(--how-text-subtle)]">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--how-border)] px-4 py-2 font-mono-num text-[11px] text-[var(--how-text-subtle)]">
          <span>↑↓ navigate · ↵ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
