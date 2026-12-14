import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Menu, UserCircle2 } from 'lucide-react';
import { Sidebar, type SidebarNavItem } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { getRoleLabel } from '@/utils/formatters';
import { IS_MOCK_API_ENABLED } from '@/services/apiClient';

interface DashboardLayoutProps {
  portalTitle: string;
  navItems: SidebarNavItem[];
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  portalTitle,
  navItems,
  children,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-ivory">
      <Sidebar
        items={navItems}
        portalTitle={portalTitle}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="z-30 flex h-16 shrink-0 items-center justify-between border-b border-navy/10 bg-white px-4 shadow-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-navy/20 text-navy hover:bg-ivory lg:hidden"
              aria-label="Open navigation drawer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-lg font-semibold text-navy">{portalTitle}</h1>
              {IS_MOCK_API_ENABLED && (
                <span className="inline-block rounded bg-gold-50 px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                  Development Mock Mode Active
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden items-center gap-2.5 text-right sm:flex">
                <div>
                  <p className="text-sm font-semibold text-navy">{user.fullName}</p>
                  <p className="font-heading text-[11px] font-medium text-gold-700">
                    {getRoleLabel(user.role)}
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold">
                  <UserCircle2 className="h-5 w-5" />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md border border-navy/20 px-3 py-1.5 font-heading text-xs font-semibold text-navy transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        <main className="scrollbar-transparent flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
