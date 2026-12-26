import React from 'react';
import type { Metadata } from 'next';
import { BookOpen, CheckCircle2, Compass, ShieldCheck, Users } from 'lucide-react';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DynamicImage } from '@/components/common/DynamicImage';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { Reveal } from '@/components/common/Reveal';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('aboutus');
}

export default function AboutPage() {
  const websiteContent = getWebsiteContent();
  const home = websiteContent.menu.home;
  const about = websiteContent.menu.aboutus;
  const contact = websiteContent.menu.contact.contactDetails;
  const banner = about.banner;

  const showVision = about.vision.isVisible !== false;
  const showMission = about.mission.isVisible !== false;
  const showPrincipal = about.principalMessage.isVisible !== false;
  const showManagement = about.management.isVisible !== false;
  const showHistoryCard = about.introduction.historyCard.isVisible !== false;

  const coreValues = about.coreValues.items.filter((v) => v.isVisible !== false);
  const inspirations = home.inspirations.items.filter((fig) => fig.isVisible !== false);

  return (
    <PublicPageGuard menuKey="aboutus" pageTitle={about.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={about.title}
          />
        )}

        {about.introduction.isVisible !== false && (
          <section className="section-padding bg-white">
            <div className="container-academic grid gap-12 lg:grid-cols-12">
              <Reveal
                className={`space-y-4 ${showHistoryCard ? 'lg:col-span-7' : 'lg:col-span-12'}`}
              >
                <SectionHeading
                  eyebrow={about.introduction.profileSectionEyebrow}
                  title={about.introduction.profileSectionTitle}
                />
                {home.about.welcomeBody.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-charcoal-500">
                    {p}
                  </p>
                ))}
                <p className="text-base leading-relaxed text-charcoal-500">
                  {home.about.summaryCard.aboutSummary}
                </p>
              </Reveal>

              {showHistoryCard && (
                <Reveal delay={0.08} className="lg:col-span-5">
                  <div className="card-academic border-t-4 border-t-gold bg-ivory p-7">
                    <div className="flex items-center gap-2.5 text-navy">
                      <BookOpen className="h-5 w-5 text-gold-700" aria-hidden="true" />
                      <h2 className="font-serif text-2xl font-semibold">
                        {about.introduction.historyCard.institutionalHistoryTitle}
                      </h2>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal-500">
                      {about.introduction.historyCard.institutionalHistoryBody}
                    </p>
                    <p className="mt-3 text-xs font-medium text-gold-700">
                      {contact.affiliationLabel}
                    </p>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {(showVision || showMission) && (
          <section className="section-padding bg-ivory">
            <div
              className={`container-academic grid gap-8 ${showVision && showMission ? 'md:grid-cols-2' : ''}`}
            >
              {showVision && (
                <Reveal className="card-academic p-8">
                  <Compass className="h-7 w-7 text-gold-700" aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                    {about.vision.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-500">
                    {home.visionMission.visionCard.vision}
                  </p>
                </Reveal>
              )}
              {showMission && (
                <Reveal delay={0.08} className="card-academic p-8">
                  <ShieldCheck className="h-7 w-7 text-forest" aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                    {about.mission.title}
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-charcoal-500">
                    {home.visionMission.missionCard.mission.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {about.coreValues.isVisible !== false && coreValues.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <SectionHeading
                eyebrow={about.coreValues.philosophyEyebrow}
                title={about.coreValues.philosophyTitle}
                subtitle={about.coreValues.philosophySubtitle}
                align="center"
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {coreValues.map((val, idx) => (
                  <Reveal key={`${val.title}-${idx}`} delay={idx * 0.06}>
                    <div className="card-academic h-full bg-ivory/60 p-6">
                      <h3 className="font-serif text-xl font-semibold text-navy">{val.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                        {val.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {about.inspirations.isVisible !== false && inspirations.length > 0 && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <SectionHeading
                eyebrow={about.inspirations.eyebrow}
                title={about.inspirations.title}
                align="center"
              />
              <div className="grid gap-8 md:grid-cols-3">
                {inspirations.map((fig, idx) => (
                  <Reveal key={fig.id} delay={idx * 0.08}>
                    <div className="card-academic flex h-full flex-col p-7 text-center">
                      {fig.imageUrl && (
                        <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-ivory p-1.5 shadow-sm">
                          <DynamicImage
                            image={fig.imageUrl}
                            fallbackAlt={fig.name}
                            sizes="230px"
                            containerClassName="h-full w-full rounded-lg"
                            imgClassName="h-full w-full rounded-lg object-cover object-top"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col items-center">
                        <span className="badge-gold">{fig.epithet}</span>
                        <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
                          {fig.name}
                        </h3>
                        <p className="mt-3 font-serif italic text-navy/90">{fig.quote}</p>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                          {fig.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {(showPrincipal || showManagement) && (
          <section className="section-padding bg-white">
            <div className="container-academic grid gap-10 lg:grid-cols-12">
              {showPrincipal && (
                <div
                  className={`card-academic p-8 ${showManagement ? 'lg:col-span-7' : 'lg:col-span-12'}`}
                >
                  <span className="badge-navy">{about.principalMessage.badge}</span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-navy">
                    {about.principalMessage.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-gold-700">
                    {home.principalMessage.name} — {home.principalMessage.designation}
                  </p>
                  <blockquote className="mt-5 border-l-4 border-gold pl-4 font-serif italic text-navy">
                    {home.principalMessage.quote}
                  </blockquote>
                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal-500">
                    {home.principalMessage.messageParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              )}

              {showManagement && (
                <div
                  className={`card-academic bg-navy p-8 text-white ${showPrincipal ? 'lg:col-span-5' : 'lg:col-span-12'}`}
                >
                  <Users className="h-7 w-7 text-gold" aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-2xl font-semibold">
                    {about.management.governanceTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/85">
                    {about.management.governanceDescription}
                  </p>
                  <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                    <div>
                      <p className="font-heading text-xs uppercase tracking-wider text-gold">
                        {about.management.governingTrustLabel}
                      </p>
                      <p className="mt-0.5 text-ivory/90">
                        {about.management.governingTrustName}
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xs uppercase tracking-wider text-gold">
                        {about.management.officeHoursLabel}
                      </p>
                      <p className="mt-0.5 text-ivory/90">{contact.officeHours}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </PublicPageGuard>
  );
}
