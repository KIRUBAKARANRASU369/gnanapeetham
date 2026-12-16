import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, FileCheck2, HelpCircle, IndianRupee } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';

export const AdmissionsPage: React.FC = () => {
  usePageSeo('admissions');
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const adm = websiteContent.menu.admission;
  const home = websiteContent.menu.home;
  const banner = adm.banner;
  const steps = adm.admissionProcess.steps.filter((s) => s.isVisible !== false);
  const faqs = adm.faqs.items.filter((f) => f.isVisible !== false);

  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const showEligibility = adm.eligibilityAndDocs.eligibility.isVisible !== false;
  const showRequiredDocs = adm.eligibilityAndDocs.requiredDocuments.isVisible !== false;
  const showFeeInfo = adm.eligibilityAndDocs.feeInfo.isVisible !== false;
  const showFaqs = isSectionVisible('admissions', 'faqs') && faqs.length > 0;
  const showEnquiryForm = isSectionVisible('admissions', 'enquiryForm');

  return (
    <div>
<<<<<<< HEAD
      {isSectionVisible('admissions', 'banner') && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {banner.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {home.admissionsEnquiry.admissionBannerNote || banner.subtitle}
            </p>
          </div>
        </section>
      )}
=======
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Admissions
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Join Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">{cms.admissionBannerNote}</p>
        </div>
      </section>
>>>>>>> origin/main

      {/* Procedure */}
      {isSectionVisible('admissions', 'procedure') && steps.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-academic">
            <SectionHeading
              eyebrow={adm.admissionProcess.procedureEyebrow}
              title={adm.admissionProcess.procedureTitle}
              subtitle={adm.admissionProcess.procedureSubtitle}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <div key={s.id} className="card-academic p-6">
                  <span className="font-serif text-3xl font-bold text-gold">{s.step}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Eligibility, Documents & Fee Info */}
      {isSectionVisible('admissions', 'eligibilityAndDocs') &&
        (showEligibility || showRequiredDocs || showFeeInfo) && (
          <section className="section-padding bg-ivory">
            <div className="container-academic grid gap-8 lg:grid-cols-3">
              {showEligibility && (
                <div className="card-academic p-7">
                  <CheckCircle2 className="h-6 w-6 text-forest" />
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
                    {adm.eligibilityAndDocs.eligibility.eligibilityTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                    {adm.eligibilityAndDocs.eligibility.eligibilityBody}
                  </p>
                </div>
              )}

              {showRequiredDocs && (
                <div className="card-academic p-7">
                  <FileCheck2 className="h-6 w-6 text-navy" />
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
                    {adm.eligibilityAndDocs.requiredDocuments.requiredDocumentsTitle}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-charcoal-500">
                    {adm.eligibilityAndDocs.requiredDocuments.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-700" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {showFeeInfo && (
                <div className="card-academic p-7">
                  <IndianRupee className="h-6 w-6 text-gold-700" />
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
                    {adm.eligibilityAndDocs.feeInfo.feeInfoTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                    {adm.eligibilityAndDocs.feeInfo.feeInfoBody}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

      {/* FAQs & Online Enquiry Form */}
      {(showFaqs || showEnquiryForm) && (
        <section className="section-padding bg-white">
          <div className="container-academic grid gap-12 lg:grid-cols-12">
            {showFaqs && (
              <div className={showEnquiryForm ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <SectionHeading
                  eyebrow={adm.faqs.eyebrow}
                  title={adm.faqs.title}
                  className="mb-6"
                />
                <div className="space-y-3">
                  {faqs.map((faq) => {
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
            )}

            {showEnquiryForm && (
              <div className={showFaqs ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <AdmissionForm />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
