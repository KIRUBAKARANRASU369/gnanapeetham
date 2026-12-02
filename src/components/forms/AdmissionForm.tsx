import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { publicService } from '@/services/publicService';
import { extractApiError } from '@/services/apiClient';
import type { AdmissionEnquiryRecord } from '@/types';

const admissionSchema = z.object({
  studentName: z.string().min(2, 'Student name must be at least 2 characters'),
  dateOfBirth: z.string().min(1, 'Please provide student date of birth'),
  applyingForStage: z.string().min(1, 'Please select an academic stage'),
  parentName: z.string().min(2, 'Parent / Guardian name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(/^[+\d\s()-]{10,18}$/, 'Please enter a valid 10+ digit contact number'),
  previousSchool: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  message: z.string().max(500, 'Message cannot exceed 500 characters').optional(),
});

type AdmissionFormValues = z.infer<typeof admissionSchema>;

export const AdmissionForm: React.FC = () => {
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionEnquiryRecord | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionFormValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      applyingForStage: '',
    },
  });

  const onSubmit = async (values: AdmissionFormValues) => {
    setServerError(null);
    try {
      const record = await publicService.submitAdmissionEnquiry(values);
      setSubmittedRecord(record);
      reset();
    } catch (err) {
      setServerError(extractApiError(err).message);
    }
  };

  if (submittedRecord) {
    return (
      <div className="card-academic border-forest/30 bg-forest-50/40 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-navy">
          Admission Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-charcoal-500">
          Thank you for your interest in Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE). Our Admissions
          Office will review your enquiry and reach out shortly.
        </p>
        <div className="mx-auto mt-5 max-w-sm rounded-lg border border-gold/40 bg-white px-4 py-3">
          <p className="font-heading text-xs uppercase tracking-wider text-charcoal-400">
            Enquiry Reference Number
          </p>
          <p className="mt-1 font-heading text-lg font-bold text-navy">
            {submittedRecord.referenceNumber}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRecord(null)}
          className="btn-outline-navy mt-6"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-academic p-6 sm:p-8" noValidate>
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-semibold text-navy">
          Online Admission Enquiry Form
        </h3>
        <p className="mt-1 text-sm text-charcoal-500">
          Complete the form below to receive confirmed grade availability and admission guidance.
        </p>
      </div>

      {serverError && (
        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="adm-studentName" className="label-academic">
            Student Full Name *
          </label>
          <input
            id="adm-studentName"
            type="text"
            className="input-academic"
            placeholder="e.g., Aarav Sharma"
            {...register('studentName')}
          />
          {errors.studentName && (
            <p className="mt-1 text-xs text-red-600">{errors.studentName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="adm-dob" className="label-academic">
            Date of Birth *
          </label>
          <input id="adm-dob" type="date" className="input-academic" {...register('dateOfBirth')} />
          {errors.dateOfBirth && (
            <p className="mt-1 text-xs text-red-600">{errors.dateOfBirth.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="adm-stage" className="label-academic">
            Academic Stage Applying For *
          </label>
          <select id="adm-stage" className="input-academic" {...register('applyingForStage')}>
            <option value="">Select Academic Stage</option>
            <option value="Primary Education">Primary Education (Subject to Intake Notice)</option>
            <option value="Middle School">Middle School (Subject to Intake Notice)</option>
            <option value="Secondary Education">Secondary Education (Subject to Confirmation)</option>
          </select>
          {errors.applyingForStage && (
            <p className="mt-1 text-xs text-red-600">{errors.applyingForStage.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="adm-parentName" className="label-academic">
            Parent / Guardian Name *
          </label>
          <input
            id="adm-parentName"
            type="text"
            className="input-academic"
            placeholder="Parent or guardian full name"
            {...register('parentName')}
          />
          {errors.parentName && (
            <p className="mt-1 text-xs text-red-600">{errors.parentName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="adm-email" className="label-academic">
            Email Address *
          </label>
          <input
            id="adm-email"
            type="email"
            className="input-academic"
            placeholder="parent@example.com"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="adm-phone" className="label-academic">
            Mobile Number *
          </label>
          <input
            id="adm-phone"
            type="tel"
            className="input-academic"
            placeholder="+91 98000 00000"
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="adm-prevSchool" className="label-academic">
            Current / Previous School
          </label>
          <input
            id="adm-prevSchool"
            type="text"
            className="input-academic"
            placeholder="Optional"
            {...register('previousSchool')}
          />
        </div>

        <div>
          <label htmlFor="adm-city" className="label-academic">
            City / Town *
          </label>
          <input
            id="adm-city"
            type="text"
            className="input-academic"
            placeholder="Your city"
            {...register('city')}
          />
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="adm-message" className="label-academic">
          Questions or Additional Notes
        </label>
        <textarea
          id="adm-message"
          rows={3}
          className="input-academic"
          placeholder="Mention preferred class/grade or specific queries..."
          {...register('message')}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-charcoal-400">
          Submitting an enquiry does not constitute confirmed admission.
        </p>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
};
