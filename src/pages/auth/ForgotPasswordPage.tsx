import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { authService } from '@/services/authService';
import { extractApiError } from '@/services/apiClient';

const forgotSchema = z.object({
  email: z.string().email('Enter a valid registered email address'),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export const ForgotPasswordPage: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({ resolver: zodResolver(forgotSchema) });

  const onSubmit = async (values: ForgotValues) => {
    setErrorMsg(null);
    try {
      const res = await authService.requestPasswordReset(values.email);
      setMessage(res.message);
    } catch (err) {
      setErrorMsg(extractApiError(err).message);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-ivory px-4 py-12">
      <div className="card-academic w-full max-w-md p-8">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-navy hover:text-gold-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>

        <h1 className="mt-4 font-serif text-2xl font-bold text-navy">Forgot Password</h1>
        <p className="mt-1.5 text-sm text-charcoal-500">
          Enter your institutional email address to receive password reset instructions.
        </p>

        {message ? (
          <div className="mt-6 rounded-lg border border-forest/30 bg-forest-50 p-4 text-sm text-forest">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{message}</p>
            </div>
            <Link to="/reset-password?token=demo-token" className="btn-primary mt-4 w-full">
              Proceed to Reset Password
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
              <label htmlFor="fp-email" className="label-academic">
                Registered Email
              </label>
              <input
                id="fp-email"
                type="email"
                className="input-academic"
                placeholder="name@srkmcbseschool.edu.in"
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  Send Reset Link
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
