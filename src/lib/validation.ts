import { z } from 'zod';
import type {
  AdmissionEnquiryFormConfig,
  ContactFormConfig,
} from '@/types/websiteContent';

export interface AdmissionEnquiryInput {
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

export interface ContactEnquiryInput {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const PHONE_REGEX = /^[+\d\s()-]{10,18}$/;

export function createAdmissionEnquirySchema(formConfig: AdmissionEnquiryFormConfig) {
  const fields = formConfig.fields;

  return z.object({
    studentName:
      fields.studentName.isVisible !== false
        ? z.string().trim().min(2, fields.studentName.errorMinLength || 'Student name is required')
        : z.string().optional(),
    dateOfBirth:
      fields.dateOfBirth.isVisible !== false
        ? z.string().trim().min(1, fields.dateOfBirth.errorRequired || 'Date of birth is required')
        : z.string().optional(),
    applyingForStage:
      fields.applyingForStage.isVisible !== false
        ? z
            .string()
            .trim()
            .min(1, fields.applyingForStage.errorRequired || 'Please select an academic stage')
        : z.string().optional(),
    parentName:
      fields.parentName.isVisible !== false
        ? z.string().trim().min(2, fields.parentName.errorRequired || 'Parent name is required')
        : z.string().optional(),
    email:
      fields.email.isVisible !== false
        ? z.string().trim().email(fields.email.errorInvalid || 'Please enter a valid email address')
        : z.string().optional(),
    phone:
      fields.phone.isVisible !== false
        ? z
            .string()
            .trim()
            .regex(PHONE_REGEX, fields.phone.errorInvalid || 'Please enter a valid contact number')
        : z.string().optional(),
    previousSchool: z.string().trim().max(200).optional(),
    city:
      fields.city.isVisible !== false
        ? z.string().trim().min(2, fields.city.errorRequired || 'City is required')
        : z.string().optional(),
    message: z
      .string()
      .trim()
      .max(500, fields.message.errorMaxLength || 'Message cannot exceed 500 characters')
      .optional(),
  });
}

export function createContactEnquirySchema(formConfig: ContactFormConfig) {
  const fields = formConfig.fields;

  return z.object({
    name:
      fields.name.isVisible !== false
        ? z.string().trim().min(2, fields.name.errorMinLength || 'Please enter your full name')
        : z.string().optional(),
    phone:
      fields.phone.isVisible !== false
        ? z
            .string()
            .trim()
            .regex(PHONE_REGEX, fields.phone.errorInvalid || 'Please enter a valid contact number')
        : z.string().optional(),
    email:
      fields.email.isVisible !== false
        ? z.string().trim().email(fields.email.errorInvalid || 'Please enter a valid email address')
        : z.string().optional(),
    subject:
      fields.subject.isVisible !== false
        ? z.string().trim().min(3, fields.subject.errorMinLength || 'Subject is required')
        : z.string().optional(),
    message:
      fields.message.isVisible !== false
        ? z.string().trim().min(10, fields.message.errorMinLength || 'Message must be at least 10 characters')
        : z.string().optional(),
  });
}
