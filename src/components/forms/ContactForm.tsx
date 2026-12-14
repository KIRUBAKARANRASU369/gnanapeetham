import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { publicService } from '@/services/publicService';
import { extractApiError } from '@/services/apiClient';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^[+\d\s()-]{10,18}$/, 'Please enter a valid contact number'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      await publicService.submitContactEnquiry(values);
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(extractApiError(err).message);
    }
  };

  if (submitted) {
    return (
      <div className="card-academic border-forest/30 bg-forest-50/40 p-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-navy">Message Sent</h3>
        <p className="mt-2 text-sm text-charcoal-500">
          Thank you for writing to us. The school office will respond during official hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-outline-navy mt-5"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-academic p-6 sm:p-8" noValidate>
      <h3 className="font-serif text-2xl font-semibold text-navy">Send Us a Message</h3>
      <p className="mt-1 text-sm text-charcoal-500">
        For general, academic, or campus visit enquiries, please complete the form below.
      </p>

      {serverError && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cnt-name" className="label-academic">
            Full Name *
          </label>
          <input
            id="cnt-name"
            type="text"
            className="input-academic"
            placeholder="Your name"
            {...register('name')}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="cnt-phone" className="label-academic">
            Phone Number *
          </label>
          <input
            id="cnt-phone"
            type="tel"
            className="input-academic"
            placeholder="+91 98000 00000"
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cnt-email" className="label-academic">
            Email Address *
          </label>
          <input
            id="cnt-email"
            type="email"
            className="input-academic"
            placeholder="you@example.com"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cnt-subject" className="label-academic">
            Subject *
          </label>
          <input
            id="cnt-subject"
            type="text"
            className="input-academic"
            placeholder="Subject of enquiry"
            {...register('subject')}
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cnt-message" className="label-academic">
            Message *
          </label>
          <textarea
            id="cnt-message"
            rows={4}
            className="input-academic"
            placeholder="How may the school office assist you?"
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          )}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary mt-6">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
};
