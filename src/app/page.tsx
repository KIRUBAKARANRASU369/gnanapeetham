import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { HeroBanner } from '@/components/layout/HeroBanner';
import { AcademicProgramsSection } from '@/components/home/AcademicProgramsSection';
import { ParentTestimonialsCarousel } from '@/components/home/ParentTestimonialsCarousel';
import { HomeNewsSectionClient } from '@/components/home/HomeNewsSectionClient';
import { HomeEventsSectionClient } from '@/components/home/HomeEventsSectionClient';
import { HomeGallerySectionClient } from '@/components/home/HomeGallerySectionClient';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { DynamicImage } from '@/components/common/DynamicImage';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { Reveal } from '@/components/common/Reveal';
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('home');
}

export default function HomePage() {
  const websiteContent = getWebsiteContent();
  const home = websiteContent.menu.home;
  const aboutus = websiteContent.menu.aboutus;
  const academic = websiteContent.menu.academic;
  const admission = websiteContent.menu.admission;
  const facilitiesMenu = websiteContent.menu.facilities;
  const galleryMenu = websiteContent.menu.gallery;
  const newsEventsMenu = websiteContent.menu['news-events'];
  const contactDetails = websiteContent.menu.contact.contactDetails;

  const coreValues = aboutus.coreValues.items.filter((v) => v.isVisible !== false);
  const inspirations = home.inspirations.items.filter((fig) => fig.isVisible !== false);
  const wings = academic.wings.items.filter((w) => w.isVisible !== false);
  const whyChooseItems = home.whyChooseUs.items.filter((i) => i.isVisible !== false);
  const facilities = facilitiesMenu.facilityItems
    .filter((f) => f.isAvailable && f.isVisible !== false)
    .slice(0, home.facilities.maxItems || 4);
  const achievements = home.achievementsAndCoCurricular.achievements.items.filter(
    (a) => a.isVisible !== false
  );
  const coCurricularItems = home.achievementsAndCoCurricular.coCurricular.items.filter(
    (c) => c.isVisible !== false
  );
  const newsItems = newsEventsMenu.announcements.items
    .filter((n) => n.isPublished && n.isVisible !== false)
    .slice(0, home.news.maxItems || 3);
  const events = newsEventsMenu.events.items
    .filter((e) => e.isPublished && e.isVisible !== false)
    .slice(0, home.events.maxItems || 3);
  const photos = galleryMenu.photos.items
    .filter((p) => p.isVisible !== false)
    .slice(0, home.gallery.photoSection.maxItems || 3);
  const videos = galleryMenu.videos.items
    .filter((v) => v.isVisible !== false)
    .slice(0, home.gallery.videoSection.maxItems || 2);

  const showHomeNews = home.news.isVisible !== false && newsItems.length > 0;
  const showHomeEvents = home.events.isVisible !== false && events.length > 0;
  const showTestimonials = home.testimonials.isVisible !== false;

  const showAboutSummaryCard = home.about.summaryCard.isVisible !== false;
  const showVisionCard = home.visionMission.visionCard.isVisible !== false;
  const showMissionCard = home.visionMission.missionCard.isVisible !== false;
  const showAchievementsCol = home.achievementsAndCoCurricular.achievements.isVisible !== false;
  const showCoCurricularCol = home.achievementsAndCoCurricular.coCurricular.isVisible !== false;
  const showGalleryPhotos = home.gallery.photoSection.isVisible !== false;
  const showGalleryVideos = home.gallery.videoSection.isVisible !== false;
  const showAdmissionForm = home.admissionsEnquiry.form.isVisible !== false;

  return (
    <PublicPageGuard menuKey="home" pageTitle={home.title}>
      <div>
        {/* Full-width Hero Banner */}
        {home.hero.isVisible !== false && (
          <HeroBanner config={home.hero} schoolName={home.branding.schoolName} />
        )}

        {/* Welcome Message & About Summary */}
        {home.about.isVisible !== false && (
          <section className="section-padding bg-white">
            <div className="container-academic grid items-center gap-12 lg:grid-cols-12">
              <Reveal className={showAboutSummaryCard ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <SectionHeading
                  eyebrow={home.about.eyebrow}
                  title={home.about.welcomeTitle}
                />
                <div className="space-y-4 text-base leading-relaxed text-charcoal-500">
                  {home.about.welcomeBody.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {(home.about.primaryCta.isVisible !== false ||
                  home.about.secondaryCta.isVisible !== false) && (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {home.about.primaryCta.isVisible !== false && (
                      <Link href={home.about.primaryCta.path} className="btn-primary">
                        {home.about.primaryCta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                    {home.about.secondaryCta.isVisible !== false && (
                      <Link href={home.about.secondaryCta.path} className="btn-outline-navy">
                        {home.about.secondaryCta.label}
                      </Link>
                    )}
                  </div>
                )}
              </Reveal>

              {showAboutSummaryCard && (
                <Reveal delay={0.08} className="lg:col-span-5">
                  <div className="card-academic border-gold/40 bg-ivory p-8">
                    <span className="badge-gold">
                      {home.about.summaryCard.aboutCardBadge || 'About the Institution'}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {home.about.summaryCard.aboutCardTitle ||
                        'Rooted in Values, Prepared for the Future'}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {home.about.summaryCard.aboutSummary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-navy/10 pt-5 text-sm text-navy">
                      {coreValues.slice(0, 4).map((val) => (
                        <li key={val.title} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold">{val.title}:</strong>{' '}
                            <span className="text-charcoal-500">{val.description}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Principal's Message */}
        {home.principalMessage.isVisible !== false && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <Reveal>
                <div className="card-academic overflow-hidden border-navy/15 bg-white">
                  <div className="grid lg:grid-cols-12">
                    <div className="flex flex-col justify-between bg-navy p-8 text-white lg:col-span-4 lg:p-10">
                      <div>
                        <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                          {home.principalMessage.eyebrow}
                        </span>
                        <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                          {home.principalMessage.title}
                        </h2>
                        <div className="mt-4 h-0.5 w-14 bg-gold" aria-hidden="true" />
                        {home.principalMessage.photoUrl && (
                          <div className="mt-6">
                            <DynamicImage
                              image={home.principalMessage.photoUrl}
                              fallbackAlt={home.principalMessage.name}
                              sizes="128px"
                              containerClassName="h-32 w-32 rounded-xl border-2 border-gold/50 shadow-md"
                              imgClassName="h-full w-full object-cover object-top"
                            />
                          </div>
                        )}
                      </div>

                      <div className="mt-8 border-t border-white/15 pt-6">
                        <p className="font-serif text-lg font-semibold text-gold-200">
                          {home.principalMessage.name}
                        </p>
                        <p className="mt-1 text-xs text-ivory/80">
                          {home.principalMessage.designation}
                        </p>
                      </div>
                    </div>

                    <div className="p-8 lg:col-span-8 lg:p-10">
                      <blockquote className="rounded-lg border-l-4 border-gold bg-ivory p-5 font-serif text-base italic leading-relaxed text-navy">
                        {home.principalMessage.quote}
                      </blockquote>
                      <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
                        {home.principalMessage.messageParagraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Vision & Mission — Deep Forest Green Band */}
        {home.visionMission.isVisible !== false && (showVisionCard || showMissionCard) && (
          <section className="section-padding bg-forest text-white">
            <div className="container-academic">
              <SectionHeading
                eyebrow={home.visionMission.eyebrow}
                title={home.visionMission.title}
                align="center"
                light
              />
              <div className="grid gap-8 lg:grid-cols-12">
                {showVisionCard && (
                  <Reveal
                    className={`rounded-xl border border-gold/30 bg-white/5 p-8 backdrop-blur-sm ${
                      showMissionCard ? 'lg:col-span-5' : 'lg:col-span-12'
                    }`}
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                      <Compass className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-gold-200">
                      {home.visionMission.visionCard.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ivory/90">
                      {home.visionMission.visionCard.vision}
                    </p>
                  </Reveal>
                )}

                {showMissionCard && (
                  <Reveal
                    delay={0.08}
                    className={`rounded-xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm ${
                      showVisionCard ? 'lg:col-span-7' : 'lg:col-span-12'
                    }`}
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                      <Sparkles className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-gold-200">
                      {home.visionMission.missionCard.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {home.visionMission.missionCard.mission.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ivory/90 sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Our Inspiration */}
        {home.inspirations.isVisible !== false && inspirations.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <SectionHeading
                eyebrow={home.inspirations.eyebrow}
                title={home.inspirations.title}
                subtitle={home.inspirations.subtitle}
                align="center"
              />
              <div className="grid gap-8 md:grid-cols-3">
                {inspirations.map((fig, idx) => (
                  <Reveal key={fig.id} delay={idx * 0.08}>
                    <div className="card-academic flex h-full flex-col border-t-4 border-t-gold bg-ivory/60 p-7 text-center">
                      {fig.imageUrl && (
                        <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-white p-1.5 shadow-sm">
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
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-gold-700">
                          {fig.epithet}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                          {fig.name}
                        </h3>
                        <blockquote className="mt-4 font-serif text-base italic text-navy/90">
                          {fig.quote}
                        </blockquote>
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

        {/* Academic Programs (Interactive Tabs) */}
        {home.academicPrograms.isVisible !== false && (
          <AcademicProgramsSection
            config={academic.programs}
            ctaLabel={home.academicPrograms.ctaLabel}
            ctaPath={home.academicPrograms.ctaPath}
          />
        )}

        {/* Academic Excellence (Wings) */}
        {home.academicExcellence.isVisible !== false && wings.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                  eyebrow={home.academicExcellence.eyebrow}
                  title={home.academicExcellence.title}
                  subtitle={home.academicExcellence.subtitle}
                  className="mb-8"
                />
                {home.academicExcellence.cta.isVisible !== false && (
                  <Link href={home.academicExcellence.cta.path} className="btn-outline-navy mb-8">
                    {home.academicExcellence.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {wings.map((wing, idx) => (
                  <Reveal key={wing.id} delay={idx * 0.06}>
                    <ContentCard
                      title={wing.title}
                      subtitle={wing.subtitle}
                      description={wing.description}
                      icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
                      footer={
                        <p className="text-xs font-medium text-gold-700">{wing.statusNote}</p>
                      }
                      className="h-full"
                    >
                      <ul className="space-y-2 text-xs text-charcoal-500">
                        {wing.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </ContentCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Why Choose Our School */}
        {home.whyChooseUs.isVisible !== false && whyChooseItems.length > 0 && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <SectionHeading
                eyebrow={home.whyChooseUs.eyebrow}
                title={
                  home.whyChooseUs.title ||
                  `Why Choose ${home.branding.schoolName}?`
                }
                align="center"
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {whyChooseItems.map((item, idx) => (
                  <Reveal key={`${item.title}-${idx}`} delay={idx * 0.06}>
                    <div className="card-academic h-full p-6">
                      <span className="font-serif text-3xl font-bold text-gold">0{idx + 1}</span>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Facilities & Infrastructure */}
        {home.facilities.isVisible !== false && facilities.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                  eyebrow={home.facilities.eyebrow}
                  title={home.facilities.title}
                  subtitle={home.facilities.subtitle}
                  className="mb-8"
                />
                {home.facilities.cta.isVisible !== false && (
                  <Link href={home.facilities.cta.path} className="btn-outline-navy mb-8">
                    {home.facilities.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {facilities.map((fac, idx) => (
                  <Reveal key={fac.id} delay={idx * 0.06}>
                    <ContentCard
                      title={fac.title}
                      subtitle={fac.category}
                      description={fac.description}
                      imageUrl={fac.imageUrl}
                      icon={!fac.imageUrl ? <Building2 className="h-5 w-5" aria-hidden="true" /> : undefined}
                      className="h-full"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Student Achievements & Co-Curricular Activities */}
        {home.achievementsAndCoCurricular.isVisible !== false &&
          (showAchievementsCol || showCoCurricularCol) && (
            <section className="section-padding bg-ivory">
              <div className="container-academic grid gap-12 lg:grid-cols-12">
                {showAchievementsCol && (
                  <Reveal className={showCoCurricularCol ? 'lg:col-span-5' : 'lg:col-span-12'}>
                    <SectionHeading
                      eyebrow={home.achievementsAndCoCurricular.achievements.eyebrow}
                      title={home.achievementsAndCoCurricular.achievements.title}
                    />
                    {achievements.length > 0 ? (
                      <div className="space-y-4">
                        {achievements.map((ach) => (
                          <div key={ach.id} className="card-academic p-5">
                            <div className="flex items-center justify-between">
                              <span className="badge-gold">{ach.category}</span>
                              <span className="text-xs font-semibold text-navy">{ach.year}</span>
                            </div>
                            <h4 className="mt-2 font-serif text-lg font-semibold text-navy">
                              {ach.title}
                            </h4>
                            <p className="mt-1 text-sm text-charcoal-500">{ach.description}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="card-academic border-dashed border-navy/20 bg-ivory/70 p-7">
                        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-navy">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-navy">
                          {home.achievementsAndCoCurricular.achievements.policyTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                          {home.achievementsAndCoCurricular.achievements.achievementsNote}
                        </p>
                      </div>
                    )}
                  </Reveal>
                )}

                {showCoCurricularCol && (
                  <Reveal delay={0.08} className={showAchievementsCol ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <SectionHeading
                      eyebrow={home.achievementsAndCoCurricular.coCurricular.eyebrow}
                      title={home.achievementsAndCoCurricular.coCurricular.title}
                      subtitle={home.achievementsAndCoCurricular.coCurricular.subtitle}
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                      {coCurricularItems.map((act, idx) => (
                        <div key={`${act.title}-${idx}`} className="card-academic p-5">
                          <span className="badge-forest">{act.category}</span>
                          <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                            {act.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                            {act.description}
                          </p>
                        </div>
                      ))}
                    </div>
                    {home.achievementsAndCoCurricular.coCurricular.cta.isVisible !== false && (
                      <div className="mt-6">
                        <Link
                          href={home.achievementsAndCoCurricular.coCurricular.cta.path}
                          className="btn-outline-navy"
                        >
                          {home.achievementsAndCoCurricular.coCurricular.cta.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </Reveal>
                )}
              </div>
            </section>
          )}

        {/* Latest News & Announcements + Events & Celebrations */}
        {(showHomeNews || showHomeEvents) && (
          <section className="section-padding bg-white">
            <div className="container-academic space-y-16">
              {showHomeNews && (
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading
                      eyebrow={home.news.eyebrow}
                      title={home.news.title}
                      className="mb-8"
                    />
                    {home.news.cta.isVisible !== false && (
                      <Link href={home.news.cta.path} className="btn-outline-navy mb-8">
                        {home.news.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <HomeNewsSectionClient items={newsItems} />
                </Reveal>
              )}

              {showHomeEvents && (
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading
                      eyebrow={home.events.eyebrow}
                      title={home.events.title}
                      className="mb-8"
                    />
                    {home.events.cta.isVisible !== false && (
                      <Link href={home.events.cta.path} className="btn-outline-navy mb-8">
                        {home.events.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <HomeEventsSectionClient events={events} />
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Photo Gallery & Video Gallery */}
        {home.gallery.isVisible !== false && (showGalleryPhotos || showGalleryVideos) && (
          <section className="section-padding bg-ivory">
            <div className="container-academic space-y-14">
              {showGalleryPhotos && photos.length > 0 && (
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading
                      eyebrow={home.gallery.photoSection.eyebrow}
                      title={home.gallery.photoSection.title}
                      className="mb-8"
                    />
                    {home.gallery.photoSection.cta.isVisible !== false && (
                      <Link href={home.gallery.photoSection.cta.path} className="btn-outline-navy mb-8">
                        {home.gallery.photoSection.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <HomeGallerySectionClient photos={photos} />
                </Reveal>
              )}

              {showGalleryVideos && videos.length > 0 && (
                <Reveal>
                  <SectionHeading
                    eyebrow={home.gallery.videoSection.eyebrow}
                    title={home.gallery.videoSection.title}
                    className="mb-8"
                  />
                  <div className="grid gap-6 md:grid-cols-2">
                    {videos.map((video) => (
                      <VideoPlayer key={video.id} video={video} />
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Admissions Enquiry — Warm Cream Band */}
        {home.admissionsEnquiry.isVisible !== false && (
          <section className="section-padding border border-[#f1dfc6] bg-[#fcf3e6] text-charcoal">
            <div className="container-academic grid items-start gap-12 lg:grid-cols-12">
              <Reveal className={showAdmissionForm ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <SectionHeading
                  eyebrow={home.admissionsEnquiry.eyebrow}
                  title={home.admissionsEnquiry.title}
                  subtitle={home.admissionsEnquiry.admissionBannerNote}
                />
                {home.admissionsEnquiry.highlights.length > 0 && (
                  <div className="space-y-4 rounded-xl border border-[#f1dfc6] bg-white/80 p-6 text-sm text-charcoal-500">
                    {home.admissionsEnquiry.highlights.map((text, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        {idx === 0 ? (
                          <BookOpen
                            className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                            aria-hidden="true"
                          />
                        ) : (
                          <HeartHandshake
                            className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                            aria-hidden="true"
                          />
                        )}
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                )}
                {home.admissionsEnquiry.cta.isVisible !== false && (
                  <Link href={home.admissionsEnquiry.cta.path} className="btn-gold mt-6">
                    {home.admissionsEnquiry.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </Reveal>
              {showAdmissionForm && (
                <Reveal delay={0.08} className="text-charcoal lg:col-span-7">
                  <AdmissionForm
                    formConfig={admission.enquiryForm}
                    schoolName={home.branding.schoolName}
                  />
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Parent Testimonials Carousel */}
        {showTestimonials && (
          <ParentTestimonialsCarousel
            testimonials={home.testimonials.items}
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.title}
            subtitle={home.testimonials.subtitle}
            emptyTitle={home.testimonials.emptyTitle}
            emptyDescription={home.testimonials.emptyDescription}
          />
        )}

        {/* Contact Information */}
        {home.contact.isVisible !== false && (
          <section className="section-padding bg-white">
            <div className="container-academic">
              <SectionHeading
                eyebrow={home.contact.eyebrow}
                title={home.contact.title}
                align="center"
              />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Reveal delay={0}>
                  <div className="card-academic h-full p-6">
                    <MapPin className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                      Campus Address
                    </h3>
                    <p className="mt-2 text-sm text-charcoal-500">
                      {contactDetails.addressLine1}
                      <br />
                      {contactDetails.addressLine2}
                      <br />
                      {contactDetails.cityStatePin}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="card-academic h-full p-6">
                    <Phone className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Mobile</h3>
                    <p className="mt-2 text-sm text-charcoal-500">
                      <a
                        href={`tel:${contactDetails.phonePrimary.replace(/\s+/g, '')}`}
                        className="transition-colors hover:text-navy"
                      >
                        {contactDetails.phonePrimary}
                      </a>
                      <br />
                      {contactDetails.phoneAdmissions}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="card-academic h-full p-6">
                    <Mail className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Email</h3>
                    <p className="mt-2 break-all text-sm text-charcoal-500">
                      <span className="font-semibold text-navy">Office Admin:</span>{' '}
                      <a
                        href={`mailto:${contactDetails.emailGeneral}`}
                        className="transition-colors hover:text-navy hover:underline"
                      >
                        {contactDetails.emailGeneral}
                      </a>
                      <br />
                      <span className="font-semibold text-navy">Principal:</span>{' '}
                      <a
                        href={`mailto:${contactDetails.emailAdmissions}`}
                        className="transition-colors hover:text-navy hover:underline"
                      >
                        {contactDetails.emailAdmissions}
                      </a>
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="card-academic h-full p-6">
                    <Clock className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                      Office Hours
                    </h3>
                    <p className="mt-2 text-sm text-charcoal-500">{contactDetails.officeHours}</p>
                    <Link
                      href={home.contact.mapCtaPath}
                      className="mt-3 inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
                    >
                      {home.contact.mapCtaLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        )}
      </div>
    </PublicPageGuard>
  );
}
