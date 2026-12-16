import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { publicService } from '@/services/publicService';
import { extractApiError } from '@/services/apiClient';
import { useWebsiteContent } from '@/hooks/usePublicContent';

interface ContactFormValues {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const websiteContent = useWebsiteContent();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const formCopy = websiteContent.menu.contact.contactForm;
  const fields = formCopy.fields;

  const contactSchema = useMemo(
    () =>
      z.object({
        name:
          fields.name.isVisible !== false
            ? z.string().min(2, fields.name.errorMinLength || 'Required')
            : z.string().optional(),
        email:
          fields.email.isVisible !== false
            ? z.string().email(fields.email.errorInvalid || 'Invalid email')
            : z.string().optional(),
        phone:
          fields.phone.isVisible !== false
            ? z
                .string()
                .regex(/^[+\d\s()-]{10,18}$/, fields.phone.errorInvalid || 'Invalid contact number')
            : z.string().optional(),
        subject:
          fields.subject.isVisible !== false
            ? z.string().min(3, fields.subject.errorMinLength || 'Required')
            : z.string().optional(),
        message:
          fields.message.isVisible !== false
            ? z.string().min(10, fields.message.errorMinLength || 'Required')
            : z.string().optional(),
      }),
    [fields]
  );

  const resolver = useMemo(() => zodResolver(contactSchema), [contactSchema]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      await publicService.submitContactEnquiry({
        name: values.name ?? '',
        email: values.email ?? '',
        phone: values.phone ?? '',
        subject: values.subject ?? '',
        message: values.message ?? '',
      });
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
        <h3 className="font-serif text-2xl font-semibold text-navy">{formCopy.success.title}</h3>
        <p className="mt-2 text-sm text-charcoal-500">{formCopy.success.description}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-outline-navy mt-5"
        >
          {formCopy.success.resetButtonLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-academic p-6 sm:p-8" noValidate>
      <h3 className="font-serif text-2xl font-semibold text-navy">{formCopy.title}</h3>
      <p className="mt-1 text-sm text-charcoal-500">{formCopy.subtitle}</p>

      {serverError && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.name.isVisible !== false && (
          <div>
            <label htmlFor="cnt-name" className="label-academic">
              {fields.name.label}
            </label>
            <input
              id="cnt-name"
              type="text"
              className="input-academic"
              placeholder={fields.name.placeholder}
              {...register('name')}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>
        )}

        {fields.phone.isVisible !== false && (
          <div>
            <label htmlFor="cnt-phone" className="label-academic">
              {fields.phone.label}
            </label>
            <input
              id="cnt-phone"
              type="tel"
              className="input-academic"
              placeholder={fields.phone.placeholder}
              {...register('phone')}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
        )}

        {fields.email.isVisible !== false && (
          <div className="sm:col-span-2">
            <label htmlFor="cnt-email" className="label-academic">
              {fields.email.label}
            </label>
            <input
              id="cnt-email"
              type="email"
              className="input-academic"
              placeholder={fields.email.placeholder}
              {...register('email')}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>
        )}

        {fields.subject.isVisible !== false && (
          <div className="sm:col-span-2">
            <label htmlFor="cnt-subject" className="label-academic">
              {fields.subject.label}
            </label>
            <input
              id="cnt-subject"
              type="text"
              className="input-academic"
              placeholder={fields.subject.placeholder}
              {...register('subject')}
            />
            {errors.subject && (
              <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>
            )}
          </div>
        )}

        {fields.message.isVisible !== false && (
          <div className="sm:col-span-2">
            <label htmlFor="cnt-message" className="label-academic">
              {fields.message.label}
            </label>
            <textarea
              id="cnt-message"
              rows={4}
              className="input-academic"
              placeholder={fields.message.placeholder}
              {...register('message')}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
            )}
          </div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary mt-6">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {formCopy.submittingLabel}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {formCopy.submitButtonLabel}
          </>
        )}
      </button>
    </form>
  );
};
