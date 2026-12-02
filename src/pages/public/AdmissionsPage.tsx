import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, FileCheck2, HelpCircle, IndianRupee } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { useHomeContent } from '@/hooks/usePublicContent';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Online Enquiry',
    description:
      'Complete the Online Admission Enquiry Form with student details and preferred academic stage.',
  },
  {
    step: '02',
    title: 'Campus Orientation & Counselling',
    description:
      'Our Admissions Office schedules a campus visit and shares confirmed class openings.',
  },
  {
    step: '03',
    title: 'Registration & Student Interaction',
    description:
      'Submit the registration form along with age-appropriate academic readiness interaction.',
  },
  {
    step: '04',
    title: 'Document Verification & Enrolment',
    description:
      'Complete verification of original documents and prescribed fee formalities to confirm seat.',
  },
];

const REQUIRED_DOCUMENTS = [
  'Original / Attested Birth Certificate issued by Municipal Corporation / Competent Authority',
  'Transfer Certificate (TC) from previous recognised school (where applicable)',
  'Previous Academic Progress Report / Marksheet',
  'Recent passport-size photographs of Student and Parents/Guardians',
  'Aadhaar Card / Valid Government Identity & Residence Proof copy',
  'Medical fitness & immunisation record',
];

export const AdmissionsPage: React.FC = () => {
  const { data: cms, isLoading } = useHomeContent();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  if (isLoading || !cms) {
    return <LoadingSpinner fullPage label="Loading admissions information..." />;
  }

  return (
    <div>
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Admissions
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Join Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">{cms.admissionBannerNote}</p>
        </div>
      </section>

      {/* Procedure */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Step-by-Step"
            title="Admission Procedure"
            subtitle="A transparent, respectful, and family-friendly admission journey."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((s) => (
              <div key={s.step} className="card-academic p-6">
                <span className="font-serif text-3xl font-bold text-gold">{s.step}</span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility, Documents & Fee Info */}
      <section className="section-padding bg-ivory">
        <div className="container-academic grid gap-8 lg:grid-cols-3">
          <div className="card-academic p-7">
            <CheckCircle2 className="h-6 w-6 text-forest" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
              Eligibility Criteria
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
              Age and class eligibility strictly follow NEP 2020 and CBSE age norms as applicable in
              the state. Confirmed class-wise intake and age cut-off dates are notified by the
              Admissions Office for each academic session.
            </p>
          </div>

          <div className="card-academic p-7">
            <FileCheck2 className="h-6 w-6 text-navy" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
              Required Documents
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-charcoal-500">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-700" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-academic p-7">
            <IndianRupee className="h-6 w-6 text-gold-700" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">Fee Information</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
              The approved fee structure (registration, tuition, and optional transport charges) is
              transparently shared during admissions counselling and published via official school
              circulars once ratified by the Managing Committee.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs & Online Enquiry Form */}
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Parent Guidance"
              title="Frequently Asked Questions"
              className="mb-6"
            />
            <div className="space-y-3">
              {cms.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="card-academic overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-2.5 font-serif text-base font-semibold text-navy">
                        <HelpCircle className="h-4 w-4 shrink-0 text-gold-700" />
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-navy transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-navy/10 bg-ivory/60 px-5 py-4 text-sm leading-relaxed text-charcoal-500">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdmissionForm />
          </div>
        </div>
      </section>
    </div>
  );
};
