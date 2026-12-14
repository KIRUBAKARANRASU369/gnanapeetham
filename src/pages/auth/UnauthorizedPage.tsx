import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getDashboardEntryPath } from '@/utils/rbac';

export const UnauthorizedPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-ivory px-4">
      <div className="card-academic max-w-md p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-700">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-navy">Access Restricted</h1>
        <p className="mt-2 text-sm text-charcoal-500">
          Your current account role does not have permission to open this portal section.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to={user ? getDashboardEntryPath(user.role) : '/'} className="btn-primary">
            Go to My Dashboard
          </Link>
          <Link to="/" className="btn-outline-navy">
            Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};
