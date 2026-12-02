import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { SchoolEmblem } from '@/components/common/SchoolEmblem';
import { cn } from '@/utils/cn';

export interface SidebarNavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  end?: boolean;
}

interface SidebarProps {
  items: SidebarNavItem[];
  portalTitle: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  portalTitle,
  mobileOpen,
  onCloseMobile,
}) => {
  const navContent = (
    <div className="flex h-full flex-col bg-navy-900 text-ivory">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Link to="/" className="flex items-center gap-3">
          <SchoolEmblem className="h-11 w-11 shrink-0" onDark />
          <div>
            <p className="font-serif text-xs font-bold leading-tight text-white">
              SRKM Vivekananda Jnanapeetham
            </p>
            <p className="font-heading text-[10px] font-semibold uppercase tracking-widest text-gold">
              {portalTitle}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded p-1 text-ivory/70 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav
        className="scrollbar-transparent flex-1 space-y-1 overflow-y-auto px-3 py-4"
        aria-label="Dashboard navigation"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3.5 py-2.5 font-heading text-xs font-medium tracking-wide transition-colors',
                isActive
                  ? 'bg-gold text-navy-900 font-semibold shadow-sm'
                  : 'text-ivory/80 hover:bg-white/10 hover:text-white'
              )
            }
          >
            <span className="shrink-0">{item.icon}</span>
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 font-heading text-xs font-medium text-ivory/80 transition hover:border-gold hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Public School Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden h-full w-64 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] shadow-2xl">{navContent}</aside>
        </div>
      )}
    </>
  );
};
