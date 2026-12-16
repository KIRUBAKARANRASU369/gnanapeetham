import React, { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { CustomDropdown, type DropdownOption } from '@/components/common/CustomDropdown';
import { publicService } from '@/services/publicService';
import { extractApiError } from '@/services/apiClient';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import type { AdmissionEnquiryRecord } from '@/types';

interface AdmissionFormValues {
  studentName?: string;
  dateOfBirth?: string;
  applyingForStage?: string;
  parentName?: string;
  email?: string;
  phone?: string;
  previousSchool?: string;
  city?: string;
  message?: string;
}

export const AdmissionForm: React.FC = () => {
  const websiteContent = useWebsiteContent();
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionEnquiryRecord | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const schoolName = websiteContent.menu.home.branding.schoolName;
  const formCopy = websiteContent.menu.admission.enquiryForm;
  const fields = formCopy.fields;

  const stageOptions = useMemo<DropdownOption<string>[]>(
    () =>
      (fields.applyingForStage.options ?? [])
        .filter((opt) => opt.isVisible !== false)
        .map((opt) => ({
          value: opt.value,
          label: opt.label,
        })),
    [fields.applyingForStage.options]
  );

  const admissionSchema = useMemo(
    () =>
      z.object({
        studentName:
          fields.studentName.isVisible !== false
            ? z.string().min(2, fields.studentName.errorMinLength || 'Required')
            : z.string().optional(),
        dateOfBirth:
          fields.dateOfBirth.isVisible !== false
            ? z.string().min(1, fields.dateOfBirth.errorRequired || 'Required')
            : z.string().optional(),
        applyingForStage:
          fields.applyingForStage.isVisible !== false
            ? z.string().min(1, fields.applyingForStage.errorRequired || 'Required')
            : z.string().optional(),
        parentName:
          fields.parentName.isVisible !== false
            ? z.string().min(2, fields.parentName.errorRequired || 'Required')
            : z.string().optional(),
        email:
          fields.email.isVisible !== false
            ? z.string().email(fields.email.errorInvalid || 'Invalid email')
            : z.string().optional(),
        phone:
          fields.phone.isVisible !== false
            ? z
                .string()
                .regex(/^[+\d\s()-]{10,18}$/, fields.phone.errorInvalid || 'Invalid phone number')
            : z.string().optional(),
        previousSchool: z.string().optional(),
        city:
          fields.city.isVisible !== false
            ? z.string().min(2, fields.city.errorRequired || 'Required')
            : z.string().optional(),
        message: z
          .string()
          .max(500, fields.message.errorMaxLength || 'Message cannot exceed 500 characters')
          .optional(),
      }),
    [fields]
  );

  const resolver = useMemo(() => zodResolver(admissionSchema), [admissionSchema]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionFormValues>({
    resolver,
    defaultValues: {
      studentName: '',
      dateOfBirth: '',
      applyingForStage: '',
      parentName: '',
      email: '',
      phone: '',
      previousSchool: '',
      city: '',
      message: '',
    },
  });

  const onSubmit = async (values: AdmissionFormValues) => {
    setServerError(null);
    try {
      const record = await publicService.submitAdmissionEnquiry({
        studentName: values.studentName ?? '',
        dateOfBirth: values.dateOfBirth ?? '',
        applyingForStage: values.applyingForStage ?? '',
        parentName: values.parentName ?? '',
        email: values.email ?? '',
        phone: values.phone ?? '',
        previousSchool: values.previousSchool,
        city: values.city ?? '',
        message: values.message,
      });
      setSubmittedRecord(record);
      reset();
    } catch (err) {
      setServerError(extractApiError(err).message);
    }
  };

  if (submittedRecord) {
    const successText = formCopy.success.descriptionTemplate.replace('{schoolName}', schoolName);
    return (
      <div className="card-academic border-forest/30 bg-forest-50/40 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
<<<<<<< HEAD
        <h3 className="font-serif text-2xl font-semibold text-navy">{formCopy.success.title}</h3>
        <p className="mt-2 text-sm text-charcoal-500">{successText}</p>
=======
        <h3 className="font-serif text-2xl font-semibold text-navy">
          Admission Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-charcoal-500">
          Thank you for your interest in Ramakrishna Mission Vivekananda Jnanapeetham (CBSE). Our Admissions
          Office will review your enquiry and reach out shortly.
        </p>
>>>>>>> origin/main
        <div className="mx-auto mt-5 max-w-sm rounded-lg border border-gold/40 bg-white px-4 py-3">
          <p className="font-heading text-xs uppercase tracking-wider text-charcoal-400">
            {formCopy.success.referenceLabel}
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
          {formCopy.success.resetButtonLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-academic p-6 sm:p-8" noValidate>
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-semibold text-navy">{formCopy.title}</h3>
        <p className="mt-1 text-sm text-charcoal-500">{formCopy.subtitle}</p>
      </div>

      {serverError && (
        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.studentName.isVisible !== false && (
          <div>
            <label htmlFor="adm-studentName" className="label-academic">
              {fields.studentName.label}
            </label>
            <input
              id="adm-studentName"
              type="text"
              className="input-academic"
              placeholder={fields.studentName.placeholder}
              {...register('studentName')}
            />
            {errors.studentName && (
              <p className="mt-1 text-xs text-red-600">{errors.studentName.message}</p>
            )}
          </div>
        )}

        {fields.dateOfBirth.isVisible !== false && (
          <div>
            <label htmlFor="adm-dob" className="label-academic">
              {fields.dateOfBirth.label}
            </label>
            <input
              id="adm-dob"
              type="date"
              className="input-academic"
              {...register('dateOfBirth')}
            />
            {errors.dateOfBirth && (
              <p className="mt-1 text-xs text-red-600">{errors.dateOfBirth.message}</p>
            )}
          </div>
        )}

        {fields.applyingForStage.isVisible !== false && (
          <div>
            <label htmlFor="adm-stage" className="label-academic">
              {fields.applyingForStage.label}
            </label>
            <Controller
              name="applyingForStage"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  id="adm-stage"
                  name={field.name}
                  options={stageOptions}
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  placeholder={fields.applyingForStage.placeholder}
                  clearable
                  error={Boolean(errors.applyingForStage)}
                  ariaLabel={fields.applyingForStage.label}
                />
              )}
            />
            {errors.applyingForStage && (
              <p className="mt-1 text-xs text-red-600">{errors.applyingForStage.message}</p>
            )}
          </div>
        )}

        {fields.parentName.isVisible !== false && (
          <div>
            <label htmlFor="adm-parentName" className="label-academic">
              {fields.parentName.label}
            </label>
            <input
              id="adm-parentName"
              type="text"
              className="input-academic"
              placeholder={fields.parentName.placeholder}
              {...register('parentName')}
            />
            {errors.parentName && (
              <p className="mt-1 text-xs text-red-600">{errors.parentName.message}</p>
            )}
          </div>
        )}

        {fields.email.isVisible !== false && (
          <div>
            <label htmlFor="adm-email" className="label-academic">
              {fields.email.label}
            </label>
            <input
              id="adm-email"
              type="email"
              className="input-academic"
              placeholder={fields.email.placeholder}
              {...register('email')}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>
        )}

        {fields.phone.isVisible !== false && (
          <div>
            <label htmlFor="adm-phone" className="label-academic">
              {fields.phone.label}
            </label>
            <input
              id="adm-phone"
              type="tel"
              className="input-academic"
              placeholder={fields.phone.placeholder}
              {...register('phone')}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
        )}

        {fields.previousSchool.isVisible !== false && (
          <div>
            <label htmlFor="adm-prevSchool" className="label-academic">
              {fields.previousSchool.label}
            </label>
            <input
              id="adm-prevSchool"
              type="text"
              className="input-academic"
              placeholder={fields.previousSchool.placeholder}
              {...register('previousSchool')}
            />
          </div>
        )}

        {fields.city.isVisible !== false && (
          <div>
            <label htmlFor="adm-city" className="label-academic">
              {fields.city.label}
            </label>
            <input
              id="adm-city"
              type="text"
              className="input-academic"
              placeholder={fields.city.placeholder}
              {...register('city')}
            />
            {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
          </div>
        )}
      </div>

      {fields.message.isVisible !== false && (
        <div className="mt-5">
          <label htmlFor="adm-message" className="label-academic">
            {fields.message.label}
          </label>
          <textarea
            id="adm-message"
            rows={3}
            className="input-academic"
            placeholder={fields.message.placeholder}
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-charcoal-400">{formCopy.disclaimer}</p>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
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
      </div>
    </form>
  );
};
