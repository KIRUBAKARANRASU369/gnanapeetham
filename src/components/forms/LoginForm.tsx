import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { extractApiError, IS_MOCK_API_ENABLED } from '@/services/apiClient';
import { getDashboardEntryPath } from '@/utils/rbac';
import { MOCK_USERS } from '@/services/mockData';

const loginSchema = z.object({
  email: z.string().email('Enter a valid institutional email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginForm: React.FC = () => {
  const { login, sessionExpiredMessage, clearSessionExpiredMessage } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    clearSessionExpiredMessage();
    try {
      const user = await login(values);
      const fromPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
      navigate(fromPath || getDashboardEntryPath(user.role), { replace: true });
    } catch (err) {
      setAuthError(extractApiError(err).message);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="card-academic p-6 sm:p-8" noValidate>
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold text-navy">Sign In to School Portal</h2>
          <p className="mt-1 text-sm text-charcoal-500">
            Access Administrator, Principal, Faculty, Student, or Parent dashboards.
          </p>
        </div>

        {(sessionExpiredMessage || authError) && (
          <div className="mb-5 flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{authError || sessionExpiredMessage}</span>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label htmlFor="login-email" className="label-academic">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className="input-academic"
              placeholder="name@srkmcbseschool.edu.in"
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="login-password" className="label-academic mb-0">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="font-heading text-xs font-semibold text-navy hover:text-gold-700"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="input-academic pr-10"
                placeholder="Enter your password"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-navy"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                Sign In
              </>
            )}
          </button>
        </div>
      </form>

      {IS_MOCK_API_ENABLED && (
        <div className="card-academic border-gold/40 bg-gold-50/50 p-5">
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-gold-700">
            Development Mock Mode — Quick Role Credentials
          </p>
          <p className="mt-1 text-xs text-charcoal-500">
            Visible only because <code className="font-mono">VITE_ENABLE_MOCK_API=true</code>.
            Click any role below to populate credentials:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MOCK_USERS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setValue('email', u.email, { shouldValidate: true });
                  setValue('password', u.password, { shouldValidate: true });
                }}
                className="rounded-md border border-navy/15 bg-white px-2.5 py-2 text-left text-xs transition hover:border-gold hover:bg-ivory"
              >
                <span className="block font-heading font-semibold text-navy">
                  {u.role.replace('_', ' ')}
                </span>
                <span className="block truncate text-[11px] text-charcoal-400">{u.email}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
