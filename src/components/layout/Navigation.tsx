import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';

export const PUBLIC_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'News & Events', to: '/news-events' },
  { label: 'Contact', to: '/contact' },
];

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ mobile = false, onNavigate }) => {
  return (
    <nav
      aria-label={mobile ? 'Mobile navigation' : 'Primary navigation'}
      className={cn(
        mobile ? 'flex flex-col gap-1' : 'hidden items-center gap-0.5 xl:flex 2xl:gap-1.5'
      )}
    >
      {PUBLIC_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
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
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};
