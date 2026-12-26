'use client';

import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { CustomDropdown } from '@/components/common/CustomDropdown';
import { cn } from '@/utils/cn';

export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
}

function getVisiblePages(
  currentPage: number,
  totalPages: number
): (number | 'ellipsis-left' | 'ellipsis-right')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const pages: (number | 'ellipsis-left' | 'ellipsis-right')[] = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    pages.push('ellipsis-left');
  }
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < totalPages - 1) {
    pages.push('ellipsis-right');
  }
  pages.push(totalPages);
  return pages;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  pageSizeOptions = [...DEFAULT_PAGE_SIZE_OPTIONS],
  onPageSizeChange,
}) => {
  const hasPageSizeSelector = Boolean(onPageSizeChange && typeof pageSize === 'number');
  if (!hasPageSizeSelector && totalPages <= 1) return null;
  if (hasPageSizeSelector && totalItems === 0) return null;

  const safePage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));
  const pages = getVisiblePages(safePage, Math.max(1, totalPages));

  const mergedSizeOptions = pageSize
    ? Array.from(new Set([...pageSizeOptions, pageSize])).sort((a, b) => a - b)
    : pageSizeOptions;

  const startItem =
    typeof totalItems === 'number' && typeof pageSize === 'number' && totalItems > 0
      ? (safePage - 1) * pageSize + 1
      : null;
  const endItem =
    typeof totalItems === 'number' && typeof pageSize === 'number' && totalItems > 0
      ? Math.min(totalItems, safePage * pageSize)
      : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
      <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-500">
        {startItem !== null && endItem !== null && typeof totalItems === 'number' ? (
          <p>
            Page <span className="font-semibold text-navy">{safePage}</span> of{' '}
            <span className="font-semibold text-navy">{totalPages}</span> • Showing{' '}
            <span className="font-semibold text-navy">{startItem}</span>–
            <span className="font-semibold text-navy">{endItem}</span> of{' '}
            <span className="font-semibold text-navy">{totalItems}</span>{' '}
            {totalItems === 1 ? 'record' : 'records'}
          </p>
        ) : (
          <p>
            Page <span className="font-semibold text-navy">{safePage}</span> of{' '}
            <span className="font-semibold text-navy">{totalPages}</span>
            {typeof totalItems === 'number' && ` (${totalItems} records)`}
          </p>
        )}

        {hasPageSizeSelector && pageSize && onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span className="text-charcoal-400">Rows:</span>
            <CustomDropdown<string>
              size="xs"
              fullWidth={false}
              minMenuWidth={84}
              ariaLabel="Records per page"
              value={String(pageSize)}
              onChange={(val) => onPageSizeChange(Number(val))}
              options={mergedSizeOptions.map((opt) => ({
                value: String(opt),
                label: `${opt}`,
              }))}
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="First page"
          title="First page"
        >
          <ChevronsLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
          title="Previous page"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {pages.map((p) =>
          typeof p === 'string' ? (
            <span
              key={p}
              className="inline-flex h-8 min-w-[1.5rem] items-center justify-center px-1 text-xs text-charcoal-400"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === safePage ? 'page' : undefined}
              className={cn(
                'inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md px-2 text-xs font-semibold transition-colors',
                p === safePage
                  ? 'bg-navy text-white'
                  : 'border border-navy/15 bg-white text-navy hover:border-gold hover:bg-ivory'
              )}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
          title="Next page"
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(totalPages)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Last page"
          title="Last page"
        >
          <ChevronsRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
