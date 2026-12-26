'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import type { AdmissionEnquiryFormConfig } from '@/types/websiteContent';

interface AdmissionFormProps {
  formConfig: AdmissionEnquiryFormConfig;
  schoolName?: string;
}

const WF_CONFIG_JSON = JSON.stringify({
  formId: '1509182000000810076',
  actiononsubmit: 1,
  msgs: {
    validEmail: 'Please enter a valid email address.',
    cannotEmpty: 'cannot be empty.',
    fileUpload: 'Please select a file to upload.',
    cannotNone: 'cannot be none.',
  },
  mndFields: [
    { name: 'Last Name', label: 'Name' },
    { name: 'Mobile', label: 'Mobile' },
    { name: 'LEADCF2', label: 'City / Town' },
    { name: 'LEADCF3', label: 'Parent / Guardian Name' },
    { name: 'LEADCF4', label: 'Classes Applying for' },
  ],
  isReCaptchaEnabled: false,
  isNumberFieldUsed: false,
  isCheckboxPresent: false,
  isPrivacyTool: false,
  isInvFieldUsed: true,
  actionUrl: '/crm/WebToLeadForm',
  isDateFieldUsed: false,
  type: 0,
  bindCaptchaFocusListener: false,
  isCookieConsentFlowEnabled: true,
  isCaptcha: false,
  isfileUp: false,
  isWebformsActionEnabled: true,
  crmUrl: 'https://crm.zoho.in',
  htmlFormName: 'WebToLeads1509182000000810076',
  picklistPresent: true,
  isZLiveDeskTracking: false,
});

const CLASS_OPTIONS = [
  '-None-',
  'Pre - KG',
  'LKG',
  'UKG',
  'I',
  'II',
  'III',
  'IV',
  'V',
];

const LEAD_SOURCE_OPTIONS = [
  '-None-',
  'Advertisement',
  'Cold Call',
  'Employee Referral',
  'External Referral',
  'Online Store',
  'Partner',
  'Public Relations',
  'Sales Email Alias',
  'Seminar Partner',
  'Internal Seminar',
  'Trade Show',
  'Web Download',
  'Web Research',
  'Chat',
  'X (Twitter)',
  'Facebook',
  'Website',
];

const ZOHO_SCRIPTS: Array<{ id: string; src: string }> = [
  {
    id: 'wf_runtime_script',
    src: 'https://crm.zoho.in/crm/javascript/webform-runtime.js',
  },
  {
    id: 'wf_anal',
    src: 'https://crm.zohopublic.in/crm/WebFormAnalyticsServeServlet?rid=3008053e33d4d4b23b687ab29df03408f829748d9e4cc14bb7c2cf445422021f73e1d72c59d332911cf9bfd83f65afaagidce63a296fc2fc324b1414a0f0558d0b20855a7affcf2c431085128a3509558c7gid63044b63b80ec56ff2b5d989973ff7a3752f74ae255856ba54cabfb99c935714gidba11ff43cdb01692b814aa69ea9a4071321fb19445e80295303649201755a36c&tw=ca1d2a27d67855af93c0e26540df36cfd70fd004faf4d693c7202bfac99ba338&version=v2',
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateAdmissionForm = (formEl: HTMLFormElement): Record<string, string> => {
  const nextErrors: Record<string, string> = {};
  const elements = formEl.elements;

  const getValue = (name: string) => {
    const el = elements.namedItem(name) as
      | HTMLInputElement
      | HTMLSelectElement
      | HTMLTextAreaElement
      | null;
    return el?.value.trim() ?? '';
  };

  if (!getValue('Last Name')) {
    nextErrors['Last Name'] = 'Name cannot be empty.';
  }
  const classVal = getValue('LEADCF4');
  if (!classVal || classVal === '-None-') {
    nextErrors.LEADCF4 = 'Classes Applying for cannot be none.';
  }
  if (!getValue('LEADCF3')) {
    nextErrors.LEADCF3 = 'Parent / Guardian Name cannot be empty.';
  }
  if (!getValue('LEADCF2')) {
    nextErrors.LEADCF2 = 'City / Town cannot be empty.';
  }
  if (!getValue('Mobile')) {
    nextErrors.Mobile = 'Mobile cannot be empty.';
  }
  const emailVal = getValue('Email');
  if (emailVal && !EMAIL_REGEX.test(emailVal)) {
    nextErrors.Email = 'Please enter a valid email address.';
  }

  return nextErrors;
};

export const AdmissionForm: React.FC<AdmissionFormProps> = ({ formConfig }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const runValidation = (event: Event) => {
      const nextErrors = validateAdmissionForm(formEl);
      if (Object.keys(nextErrors).length > 0) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        setErrors(nextErrors);
        const firstFieldName = Object.keys(nextErrors)[0];
        const firstField = formEl.elements.namedItem(firstFieldName) as HTMLElement | null;
        firstField?.focus();
        return;
      }
      setErrors({});
    };

    const handleCaptureSubmit = (event: SubmitEvent) => {
      if (event.target !== formEl) return;
      runValidation(event);
    };

    const handleCaptureClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.id === 'formsubmit' && formEl.contains(target)) {
        runValidation(event);
      }
    };

    window.addEventListener('submit', handleCaptureSubmit, true);
    window.addEventListener('click', handleCaptureClick, true);

    const injected: HTMLScriptElement[] = [];

    for (const def of ZOHO_SCRIPTS) {
      const existing = document.getElementById(def.id);
      if (existing) {
        existing.remove();
      }
      const script = document.createElement('script');
      script.id = def.id;
      script.src = def.src;
      script.async = false;
      formEl.appendChild(script);
      injected.push(script);
    }

    return () => {
      window.removeEventListener('submit', handleCaptureSubmit, true);
      window.removeEventListener('click', handleCaptureClick, true);
      for (const script of injected) {
        script.remove();
      }
    };
  }, []);

  const clearError = (name: string) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const emailExtraAttrs = {
    ftype: 'email',
    crmlabel: '',
  } as React.InputHTMLAttributes<HTMLInputElement>;

  return (
    <div id="crmWebToEntityForm" className="zcwf_lblLeft crmWebToEntityForm card-academic p-6 sm:p-8">
      <div className="wf_customMessageBox" id="wf_splash" style={{ display: 'none' }}>
        <div className="wf_customCircle">
          <div className="wf_customCheckMark" />
        </div>
        <span id="wf_splash_info" />
      </div>

      <form
        ref={formRef}
        id="webform1509182000000810076"
        name="WebToLeads1509182000000810076"
        acceptCharset="UTF-8"
        onReset={() => setErrors({})}
      >
        <input
          type="text"
          style={{ display: 'none' }}
          name="xnQsjsdp"
          defaultValue="b6f8f7c3df15b528b011119654da3bd83ca1c73fc67b8bebee0643c8e206e56f"
        />
        <input type="hidden" name="zc_gad" id="zc_gad" defaultValue="" />
        <input
          type="text"
          style={{ display: 'none' }}
          name="xmIwtLD"
          defaultValue="278b23716216c4f7d81a7ab3f506814ab1075076b3bc9a5066ce9bc4f8d834376560205610b295bf6bd9e7ac18d81377"
        />
        <input type="text" style={{ display: 'none' }} name="actionType" defaultValue="TGVhZHM=" />
        <input type="text" style={{ display: 'none' }} name="returnURL" defaultValue="null" />
        {/* Do not remove this code. */}

        <div className="mb-6">
          <h3 className="font-serif text-2xl font-semibold text-navy">{formConfig.title}</h3>
          <p className="mt-1 text-sm text-charcoal-500">{formConfig.subtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="zcwf_row">
            <label htmlFor="Last_Name" className="label-academic">
              Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="Last_Name"
              name="Last Name"
              aria-required="true"
              aria-invalid={Boolean(errors['Last Name'])}
              aria-label="Last Name"
              maxLength={80}
              onChange={() => clearError('Last Name')}
              className={cn(
                'input-academic',
                errors['Last Name'] && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder="e.g., Aarav Sharma"
            />
            {errors['Last Name'] && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors['Last Name']}
              </p>
            )}
          </div>

          <div className="zcwf_row">
            <label htmlFor="LEADCF4" className="label-academic">
              Classes Applying for <span className="text-red-600">*</span>
            </label>
            <select
              id="LEADCF4"
              name="LEADCF4"
              role="combobox"
              aria-expanded="false"
              aria-haspopup="listbox"
              aria-required="true"
              aria-invalid={Boolean(errors.LEADCF4)}
              aria-label="LEADCF4"
              data-wf-change="addAriaSelected1509182000000810076"
              defaultValue="-None-"
              onChange={() => clearError('LEADCF4')}
              className={cn(
                'input-academic',
                errors.LEADCF4 && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
            >
              {CLASS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.LEADCF4 && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.LEADCF4}
              </p>
            )}
          </div>

          <div className="zcwf_row">
            <label htmlFor="LEADCF3" className="label-academic">
              Parent / Guardian Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="LEADCF3"
              name="LEADCF3"
              aria-required="true"
              aria-invalid={Boolean(errors.LEADCF3)}
              aria-label="LEADCF3"
              maxLength={255}
              onChange={() => clearError('LEADCF3')}
              className={cn(
                'input-academic',
                errors.LEADCF3 && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder="Parent or guardian full name"
            />
            {errors.LEADCF3 && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.LEADCF3}
              </p>
            )}
          </div>

          <div className="zcwf_row">
            <label htmlFor="LEADCF2" className="label-academic">
              City / Town <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="LEADCF2"
              name="LEADCF2"
              aria-required="true"
              aria-invalid={Boolean(errors.LEADCF2)}
              aria-label="LEADCF2"
              maxLength={255}
              onChange={() => clearError('LEADCF2')}
              className={cn(
                'input-academic',
                errors.LEADCF2 && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder="Your city"
              title="Your city"
            />
            {errors.LEADCF2 && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.LEADCF2}
              </p>
            )}
          </div>

          <div className="zcwf_row">
            <label htmlFor="Mobile" className="label-academic">
              Mobile <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="Mobile"
              name="Mobile"
              aria-required="true"
              aria-invalid={Boolean(errors.Mobile)}
              aria-label="Mobile"
              maxLength={30}
              onChange={() => clearError('Mobile')}
              className={cn(
                'input-academic',
                errors.Mobile && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder="+91 98000 00000"
            />
            {errors.Mobile && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.Mobile}
              </p>
            )}
          </div>

          <div className="zcwf_row">
            <label htmlFor="Email" className="label-academic">
              Email
            </label>
            <input
              type="text"
              autoComplete="off"
              id="Email"
              name="Email"
              aria-required="false"
              aria-invalid={Boolean(errors.Email)}
              aria-label="Email"
              maxLength={100}
              onChange={() => clearError('Email')}
              className={cn(
                'input-academic',
                errors.Email && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder="parent@example.com"
              {...emailExtraAttrs}
            />
            {errors.Email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.Email}
              </p>
            )}
          </div>
        </div>

        {/* Hidden Lead Source field (preset to Website) */}
        <div className="zcwf_row wfrm_fld_dpNn hidden" aria-hidden="true">
          <label htmlFor="Lead_Source">Lead Source</label>
          <select
            id="Lead_Source"
            name="Lead Source"
            role="combobox"
            aria-expanded="false"
            aria-haspopup="listbox"
            aria-required="false"
            aria-label="Lead Source"
            data-wf-change="addAriaSelected1509182000000810076"
            defaultValue="Website"
          >
            {LEAD_SOURCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="zcwf_row mt-5">
          <label htmlFor="Description" className="label-academic">
            Questions or Additional Notes
          </label>
          <textarea
            id="Description"
            name="Description"
            rows={3}
            aria-multiline="true"
            aria-required="false"
            aria-label="Description"
            className="input-academic"
            placeholder="Mention preferred class/grade or specific queries..."
          />
        </div>

        {/* Honeypot field — Do not remove */}
        <input
          type="text"
          style={{ display: 'none' }}
          name="aG9uZXlwb3Q"
          defaultValue=""
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="min-w-0 flex-1 text-xs text-charcoal-400">{formConfig.disclaimer}</p>
          <div className="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-3">
            <input
              type="reset"
              className="zcwf_button btn-outline-navy cursor-pointer"
              role="button"
              name="reset"
              value="Reset"
              aria-label="Reset"
              title="Reset"
            />
            <input
              type="submit"
              id="formsubmit"
              role="button"
              className="formsubmit zcwf_button btn-primary cursor-pointer"
              value="Submit Enquiry"
              aria-label="Submit Enquiry"
              title="Submit Enquiry"
            />
          </div>
        </div>

        <span
          id="wfConfig1509182000000810076"
          className="wfaWebformConfigAnchor"
          data-wf-config={WF_CONFIG_JSON}
        />
        {/* Do not remove this --- Analytics Tracking code loaded dynamically in useEffect */}
      </form>
    </div>
  );
};
