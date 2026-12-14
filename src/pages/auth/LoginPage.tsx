import React from 'react';
import { Navigate } from 'react-router-dom';
import { LoginForm } from '@/components/forms/LoginForm';
import { useAuth } from '@/contexts/AuthContext';
import { getDashboardEntryPath } from '@/utils/rbac';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    return <Navigate to={getDashboardEntryPath(user.role)} replace />;
  }

  return (
    <div className="min-h-[82vh] bg-ivory py-12 sm:py-16">
      <div className="container-academic grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-8">
          <h1 className="font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Unified Academic & Administrative Portal
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
            Sign in with your institutional credentials to access role-specific dashboards for
            School Administration, Principal Oversight, Faculty, Students, and Parents.
          </p>

          <div className="mt-8 rounded-xl border border-navy/10 bg-white p-5 text-xs leading-relaxed text-charcoal-500">
            <p className="font-heading font-semibold uppercase tracking-wider text-navy">
              Security Notice
            </p>
            <p className="mt-1.5">
              Access permissions are verified on every request by the backend API server. Parents
              only view records belonging to their linked children.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};
