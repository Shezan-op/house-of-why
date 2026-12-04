import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface TooltipProps {
  content: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  delayDuration?: number;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

export function Tooltip({
  content,
  side = 'top',
  delayDuration = 300,
  children,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);
  const tooltipId = useId();

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const gap = 8;

    let resolvedSide = side;
    if (side === 'top' && rect.top < 48) resolvedSide = 'bottom';
    if (side === 'bottom' && window.innerHeight - rect.bottom < 48) resolvedSide = 'top';
    if (side === 'left' && rect.left < 120) resolvedSide = 'right';
    if (side === 'right' && window.innerWidth - rect.right < 120) resolvedSide = 'left';

    let top = rect.top - gap;
    let left = rect.left + rect.width / 2;

    if (resolvedSide === 'bottom') {
      top = rect.bottom + gap;
      left = rect.left + rect.width / 2;
    } else if (resolvedSide === 'left') {
      top = rect.top + rect.height / 2;
      left = rect.left - gap;
    } else if (resolvedSide === 'right') {
      top = rect.top + rect.height / 2;
      left = rect.right + gap;
    }

    setCoords({ top, left });
  };

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!content) return children;

  const handleMouseEnter = () => {
    timerRef.current = window.setTimeout(() => setOpen(true), delayDuration);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setOpen(false);
  };

  const trigger = React.cloneElement(children, {
    ref: triggerRef as React.Ref<HTMLElement>,
    'aria-describedby': open ? tooltipId : undefined,
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      handleMouseEnter();
      children.props.onMouseEnter?.(e);
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      handleMouseLeave();
      children.props.onMouseLeave?.(e);
    },
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      setOpen(true);
      children.props.onFocus?.(e);
    },
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      setOpen(false);
      children.props.onBlur?.(e);
    },
  } as React.HTMLAttributes<HTMLElement>);

  return (
    <>
      {trigger}
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            style={{ top: coords.top, left: coords.left }}
            className="fixed z-50 -translate-x-1/2 -translate-y-full pointer-events-none rounded-[8px] border border-[var(--how-border-strong)] bg-[#172B26] px-2.5 py-1.5 text-[12px] font-medium text-[var(--how-text)] shadow-md whitespace-nowrap"
          >
            {content}
          </div>,
          document.body
        )}
    </>
  );
}
