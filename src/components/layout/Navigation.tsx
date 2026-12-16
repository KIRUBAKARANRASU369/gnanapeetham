import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { websiteContentService } from '@/services/websiteContentService';

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ mobile = false, onNavigate }) => {
  const websiteContent = useWebsiteContent();
  const { isMenuVisible } = usePageVisibility();

  const visibleItems = websiteContentService
    .getOrderedMenus(websiteContent)
    .filter((item) => isMenuVisible(item.key));

  return (
    <nav
      aria-label={mobile ? 'Mobile navigation' : 'Primary navigation'}
      className={cn(
        mobile ? 'flex flex-col gap-1' : 'hidden items-center gap-0.5 xl:flex 2xl:gap-1.5'
      )}
    >
      {visibleItems.map((item) => (
        <NavLink
          key={item.key}
          to={item.path}
          end={item.path === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'whitespace-nowrap font-heading font-semibold uppercase transition-colors',
              mobile
                ? cn(
                    'w-full rounded-md px-3.5 py-2.5 text-left text-xs tracking-wider',
                    isActive
                      ? 'border-l-2 border-gold bg-ivory text-navy'
                      : 'text-charcoal hover:bg-ivory/70 hover:text-navy'
                  )
                : cn(
                    'relative px-2.5 py-2 text-[11.5px] tracking-[0.07em] 2xl:px-3 2xl:text-xs',
                    isActive
                      ? 'text-navy after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:rounded-full after:bg-gold'
                      : 'text-charcoal-500 hover:text-navy'
                  )
            )
          }
        >
          {item.title}
        </NavLink>
      ))}
    </nav>
  );
};
