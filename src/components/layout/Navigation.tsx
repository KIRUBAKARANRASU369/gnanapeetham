'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import type { NavMenuItem } from '@/lib/content';

interface NavigationProps {
  items: NavMenuItem[];
  mobile?: boolean;
  onNavigate?: () => void;
  onBeforeNavigate?: (targetPath: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  items,
  mobile = false,
  onNavigate,
  onBeforeNavigate,
}) => {
  const pathname = usePathname() || '/';

  return (
    <nav
      aria-label={mobile ? 'Mobile navigation' : 'Primary navigation'}
      className={cn(
        mobile ? 'flex flex-col gap-1' : 'hidden items-center gap-0.5 xl:flex 2xl:gap-1.5'
      )}
    >
      {items.map((item) => {
        const isActive =
          item.path === '/'
            ? pathname === '/'
            : pathname === item.path || pathname.startsWith(`${item.path}/`);

        return (
          <Link
            key={item.key}
            href={item.path}
            scroll={false}
            onClick={() => {
              onBeforeNavigate?.(item.path);
              onNavigate?.();
            }}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'whitespace-nowrap font-heading font-semibold uppercase transition-colors',
              mobile
                ? cn(
                    'w-full rounded-md px-3.5 py-2.5 text-left text-xs tracking-wider',
                    isActive
                      ? 'border-l-2 border-[#9E3D0B] bg-[#f2e4ce] text-[#9E3D0B]'
                      : 'text-[#3E2A1E] hover:bg-[#f2e4ce]/70 hover:text-[#9E3D0B]'
                  )
                : cn(
                    'relative px-2.5 py-2 text-[11.5px] tracking-[0.07em] 2xl:px-3 2xl:text-xs',
                    isActive
                      ? 'text-[#9E3D0B] after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:rounded-full after:bg-[#9E3D0B]'
                      : 'text-[#3E2A1E] hover:text-[#9E3D0B]'
                  )
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
};
