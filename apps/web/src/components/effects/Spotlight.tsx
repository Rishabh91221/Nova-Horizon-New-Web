'use client';

import { useRef, type HTMLAttributes, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';

/**
 * A card with a soft light that follows the cursor. Degrades to a plain card
 * on touch devices, where there is no hover.
 */
export function Spotlight({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-subtle bg-elevated/85 shadow-sm backdrop-blur-sm',
        'transition-[border-color,box-shadow,transform] duration-500 ease-out',
        'hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10 hover:-translate-y-1',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--sx, 50%) var(--sy, 0%), rgb(var(--brand-primary) / 0.16), transparent 62%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
