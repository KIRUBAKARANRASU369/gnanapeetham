import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, KeyRound, Loader2 } from 'lucide-react';
import { authService } from '@/services/authService';
import { extractApiError } from '@/services/apiClient';

const resetSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ResetValues = z.infer<typeof resetSchema>;

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({ resolver: zodResolver(resetSchema) });

  const onSubmit = async (values: ResetValues) => {
    setErrorMsg(null);
    try {
      const res = await authService.resetPassword(token, values.password);
      setDoneMsg(res.message);
    } catch (err) {
      setErrorMsg(extractApiError(err).message);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-ivory px-4 py-12">
      <div className="card-academic w-full max-w-md p-8">
        <h1 className="font-serif text-2xl font-bold text-navy">Set New Password</h1>
        <p className="mt-1.5 text-sm text-charcoal-500">
          Choose a strong password for your school portal account.
        </p>

        {doneMsg ? (
          <div className="mt-6 rounded-lg border border-forest/30 bg-forest-50 p-4 text-sm text-forest">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{doneMsg}</p>
            </div>
            <Link to="/login" className="btn-primary mt-4 w-full">
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
            {errorMsg && (
              <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {errorMsg}
              </div>
            )}
            <div>
              <label htmlFor="rp-pwd" className="label-academic">
                New Password
              </label>
              <input
                id="rp-pwd"
                type="password"
                className="input-academic"
                {...register('password')}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="rp-cpwd" className="label-academic">
                Confirm New Password
              </label>
              <input
                id="rp-cpwd"
                type="password"
                className="input-academic"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <KeyRound className="h-4 w-4" />
                  Reset Password
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
