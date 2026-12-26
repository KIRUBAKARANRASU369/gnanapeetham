import React from 'react';

export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center bg-ivory px-4 py-16"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-navy/20 border-t-gold" />
        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
          Loading...
        </p>
      </div>
    </div>
  );
}
