import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
}) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
      <p className="text-xs text-charcoal-500">
        Page <span className="font-semibold text-navy">{currentPage}</span> of{' '}
        <span className="font-semibold text-navy">{totalPages}</span>
        {typeof totalItems === 'number' && ` (${totalItems} records)`}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded border border-navy/20 bg-white text-navy transition hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={cn(
              'inline-flex h-8 min-w-[2rem] items-center justify-center rounded px-2 font-heading text-xs font-semibold transition',
              p === currentPage
                ? 'bg-navy text-white'
                : 'border border-navy/20 bg-white text-navy hover:bg-navy/5'
            )}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded border border-navy/20 bg-white text-navy transition hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
