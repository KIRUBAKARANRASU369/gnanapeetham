import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle2, FileCheck2, IndianRupee } from 'lucide-react';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { AdmissionsFaqClient } from '@/components/pages/AdmissionsFaqClient';
import { Reveal } from '@/components/common/Reveal';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('admission');
}

export default function AdmissionsPage() {
  const websiteContent = getWebsiteContent();
  const adm = websiteContent.menu.admission;
  const home = websiteContent.menu.home;
  const banner = adm.banner;
  const steps = adm.admissionProcess.steps.filter((s) => s.isVisible !== false);
  const faqs = adm.faqs.items.filter((f) => f.isVisible !== false);

  const showEligibility = adm.eligibilityAndDocs.eligibility.isVisible !== false;
  const showRequiredDocs = adm.eligibilityAndDocs.requiredDocuments.isVisible !== false;
  const showFeeInfo = adm.eligibilityAndDocs.feeInfo.isVisible !== false;
  const showFaqs = adm.faqs.isVisible !== false && faqs.length > 0;
  const showEnquiryForm = adm.enquiryForm.isVisible !== false;

  return (
    <PublicPageGuard menuKey="admission" pageTitle={adm.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={home.admissionsEnquiry.admissionBannerNote || banner.subtitle}
            breadcrumbCurrent={adm.title}
          />
        )}

        {adm.admissionProcess.isVisible !== false && steps.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <SectionHeading
                eyebrow={adm.admissionProcess.procedureEyebrow}
                title={adm.admissionProcess.procedureTitle}
                subtitle={adm.admissionProcess.procedureSubtitle}
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((s, idx) => (
                  <Reveal key={s.id} delay={idx * 0.06}>
                    <div className="card-academic h-full bg-ivory/60 p-6">
                      <span className="font-serif text-3xl font-bold text-gold">{s.step}</span>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                        {s.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {adm.eligibilityAndDocs.isVisible !== false &&
          (showEligibility || showRequiredDocs || showFeeInfo) && (
            <section className="section-padding bg-ivory">
              <div className="container-academic grid gap-8 lg:grid-cols-3">
                {showEligibility && (
                  <div className="card-academic p-7">
                    <CheckCircle2 className="h-6 w-6 text-forest" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {adm.eligibilityAndDocs.eligibility.eligibilityTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {adm.eligibilityAndDocs.eligibility.eligibilityBody}
                    </p>
                  </div>
                )}

                {showRequiredDocs && (
                  <div className="card-academic p-7">
                    <FileCheck2 className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {adm.eligibilityAndDocs.requiredDocuments.requiredDocumentsTitle}
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm text-charcoal-500">
                      {adm.eligibilityAndDocs.requiredDocuments.requiredDocuments.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showFeeInfo && (
                  <div className="card-academic p-7">
                    <IndianRupee className="h-6 w-6 text-navy" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {adm.eligibilityAndDocs.feeInfo.feeInfoTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {adm.eligibilityAndDocs.feeInfo.feeInfoBody}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

        {(showFaqs || showEnquiryForm) && (
          <section className="section-padding bg-[#fcf3e6]">
            <div className="container-academic grid gap-12 lg:grid-cols-12">
              {showFaqs && (
                <div className={showEnquiryForm ? 'lg:col-span-5' : 'lg:col-span-12'}>
                  <SectionHeading
                    eyebrow={adm.faqs.eyebrow}
                    title={adm.faqs.title}
                    className="mb-6"
                  />
                  <AdmissionsFaqClient faqs={faqs} />
                </div>
              )}

              {showEnquiryForm && (
                <div
                  id="admission-enquiry-form"
                  className={showFaqs ? 'lg:col-span-7 scroll-mt-24' : 'lg:col-span-12 scroll-mt-24'}
                >
                  <AdmissionForm
                    formConfig={adm.enquiryForm}
                    schoolName={home.branding.schoolName}
                  />
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </PublicPageGuard>
  );
}
