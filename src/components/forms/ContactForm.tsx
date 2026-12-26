'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import type { ContactFormConfig } from '@/types/websiteContent';

interface ContactFormProps {
  formConfig: ContactFormConfig;
}

const WF_CONFIG_JSON = JSON.stringify({
  formId: '1509182000000810101',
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
    { name: 'Description', label: 'Questions or Additional Notes' },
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
  htmlFormName: 'WebToLeads1509182000000810101',
  picklistPresent: true,
  isZLiveDeskTracking: false,
});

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
    src: 'https://crm.zohopublic.in/crm/WebFormAnalyticsServeServlet?rid=58be1b028b213a64ccf7b9c34684604a88319f5dcc722acdd66020b89eb3c80fd0157e02b5e7becc1d0c24af441dd0b3gidb908c60135dca87140f2faeb1c892890ea23e604e1b9de6fde0824160cda9e02gid343bd1d36c3e2ad7350efa9ceede444a385d00988e64e4f7a5ae2e3583f27125gid5f7d4c8177db1a2720f746637aa26670aead466ffc3dabbe271fcb7a172bb0fe&tw=c86452beda0c11177ccd8c634a641749839f40309288ea6b699d20d19edf00e6&version=v2',
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContactForm = (formEl: HTMLFormElement): Record<string, string> => {
  const nextErrors: Record<string, string> = {};
  const elements = formEl.elements;

  const getValue = (name: string) => {
    const el = elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
    return el?.value.trim() ?? '';
  };

  if (!getValue('Last Name')) {
    nextErrors['Last Name'] = 'Name cannot be empty.';
  }
  if (!getValue('Mobile')) {
    nextErrors.Mobile = 'Mobile cannot be empty.';
  }
  const emailVal = getValue('Email');
  if (emailVal && !EMAIL_REGEX.test(emailVal)) {
    nextErrors.Email = 'Please enter a valid email address.';
  }
  if (!getValue('Description')) {
    nextErrors.Description = 'Questions or Additional Notes cannot be empty.';
  }

  return nextErrors;
};

export const ContactForm: React.FC<ContactFormProps> = ({ formConfig }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const runValidation = (event: Event) => {
      const nextErrors = validateContactForm(formEl);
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
        id="webform1509182000000810101"
        name="WebToLeads1509182000000810101"
        acceptCharset="UTF-8"
        onReset={() => setErrors({})}
      >
        <input
          type="text"
          style={{ display: 'none' }}
          name="xnQsjsdp"
          defaultValue="de2bc072f371b557b7dfb33ebc870af018571e83b3245a7fb611d72e7de55b4d"
        />
        <input type="hidden" name="zc_gad" id="zc_gad" defaultValue="" />
        <input
          type="text"
          style={{ display: 'none' }}
          name="xmIwtLD"
          defaultValue="f57f0bbfa21af4dfe231700a173daf37d4db8dbb01198b26ac68efe7b22a648eaa8293bbbaad8d0c079078c766655891"
        />
        <input type="text" style={{ display: 'none' }} name="actionType" defaultValue="TGVhZHM=" />
        <input type="text" style={{ display: 'none' }} name="returnURL" defaultValue="null" />
        {/* Do not remove this code. */}

        <div className="mb-6">
          <h3 className="zcwf_title font-serif text-2xl font-semibold text-navy">
            {formConfig.title}
          </h3>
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
              placeholder={formConfig.fields.name.placeholder}
            />
            {errors['Last Name'] && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors['Last Name']}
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
              placeholder={formConfig.fields.phone.placeholder}
            />
            {errors.Mobile && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.Mobile}
              </p>
            )}
          </div>

          <div className="zcwf_row sm:col-span-2">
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
              placeholder={formConfig.fields.email.placeholder}
              {...emailExtraAttrs}
            />
            {errors.Email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.Email}
              </p>
            )}
          </div>

          <div className="zcwf_row sm:col-span-2">
            <label htmlFor="Designation" className="label-academic">
              Subject
            </label>
            <input
              type="text"
              id="Designation"
              name="Designation"
              aria-required="false"
              aria-label="Designation"
              maxLength={100}
              className="input-academic"
              placeholder={formConfig.fields.subject.placeholder}
            />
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
              data-wf-change="addAriaSelected1509182000000810101"
              defaultValue="Website"
            >
              {LEAD_SOURCE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="zcwf_row sm:col-span-2">
            <label htmlFor="Description" className="label-academic">
              Questions or Additional Notes <span className="text-red-600">*</span>
            </label>
            <textarea
              id="Description"
              name="Description"
              rows={4}
              aria-multiline="true"
              aria-required="true"
              aria-invalid={Boolean(errors.Description)}
              aria-label="Description"
              onChange={() => clearError('Description')}
              className={cn(
                'input-academic',
                errors.Description && 'border-red-500 focus:border-red-500 focus:ring-red-200'
              )}
              placeholder={formConfig.fields.message.placeholder}
            />
            {errors.Description && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.Description}
              </p>
            )}
          </div>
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

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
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
            value="Submit"
            aria-label="Submit"
            title="Submit"
          />
        </div>

        <span
          id="wfConfig1509182000000810101"
          className="wfaWebformConfigAnchor"
          data-wf-config={WF_CONFIG_JSON}
        />
        {/* Do not remove this --- Analytics Tracking code loaded dynamically in useEffect */}
      </form>
    </div>
  );
};
