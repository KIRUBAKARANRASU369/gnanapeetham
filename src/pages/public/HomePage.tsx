import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
  X,
} from 'lucide-react';
import { HeroBanner } from '@/components/layout/HeroBanner';
import { AcademicProgramsSection } from '@/components/home/AcademicProgramsSection';
import { ParentTestimonialsCarousel } from '@/components/home/ParentTestimonialsCarousel';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { NewsCard } from '@/components/common/NewsCard';
import { EventCard } from '@/components/common/EventCard';
import { GalleryGrid } from '@/components/common/GalleryGrid';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { DynamicImage } from '@/components/common/DynamicImage';
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import type {
  WebsiteEventItem,
  WebsiteGalleryPhoto,
  WebsiteNewsItem,
} from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

export const HomePage: React.FC = () => {
  usePageSeo('home');
  const websiteContent = useWebsiteContent();
  const { isPageVisible, isSectionVisible } = usePageVisibility();
  const [activePhoto, setActivePhoto] = useState<WebsiteGalleryPhoto | null>(null);
  const [selectedNews, setSelectedNews] = useState<WebsiteNewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<WebsiteEventItem | null>(null);

  const home = websiteContent.menu.home;
  const aboutus = websiteContent.menu.aboutus;
  const academic = websiteContent.menu.academic;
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

  const showHomeNews = isSectionVisible('home', 'news') && newsItems.length > 0;
  const showHomeEvents = isSectionVisible('home', 'events') && events.length > 0;
  const showTestimonials =
    isSectionVisible('home', 'testimonials') &&
    isPageVisible('testimonials') &&
    isSectionVisible('testimonials', 'testimonialsSection');

  const showAboutSummaryCard = home.about.summaryCard.isVisible !== false;
  const showVisionCard = home.visionMission.visionCard.isVisible !== false;
  const showMissionCard = home.visionMission.missionCard.isVisible !== false;
  const showAchievementsCol = home.achievementsAndCoCurricular.achievements.isVisible !== false;
  const showCoCurricularCol = home.achievementsAndCoCurricular.coCurricular.isVisible !== false;
  const showGalleryPhotos = home.gallery.photoSection.isVisible !== false;
  const showGalleryVideos = home.gallery.videoSection.isVisible !== false;
  const showAdmissionForm = home.admissionsEnquiry.form.isVisible !== false;

  return (
    <div>
      {/* 4. Full-width Hero Banner */}
      {isSectionVisible('home', 'hero') && (
        <HeroBanner config={home.hero} schoolName={home.branding.schoolName} />
      )}

      {/* 5. Welcome Message */}
<<<<<<< HEAD
      {isSectionVisible('home', 'welcome') && (
        <section className="section-padding bg-white">
          <div className="container-academic grid items-center gap-12 lg:grid-cols-12">
            <div className={showAboutSummaryCard ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <SectionHeading
                eyebrow={home.about.eyebrow}
                title={home.about.welcomeTitle}
=======
      <section className="section-padding bg-white">
        <div className="container-academic grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Welcome to Our Campus"
              title={cms.welcomeTitle}
            />
            <div className="space-y-4 text-base leading-relaxed text-charcoal-500">
              {cms.welcomeBody.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary">
                Our Heritage & Philosophy
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/academics" className="btn-outline-navy">
                Academic Overview
              </Link>
            </div>
          </div>

          {/* 7. About the School Summary Card */}
          <div className="lg:col-span-5">
            <div className="card-academic border-gold/40 bg-ivory p-8">
              <span className="badge-gold">About the Institution</span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
                Rooted in Values, Prepared for the Future
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                {cms.aboutSummary}
              </p>
              <ul className="mt-6 space-y-3 border-t border-navy/10 pt-5 text-sm text-navy">
                {cms.coreValues.slice(0, 4).map((val) => (
                  <li key={val.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
                    <span>
                      <strong className="font-semibold">{val.title}:</strong>{' '}
                      <span className="text-charcoal-500">{val.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Principal's Message */}
      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <div className="card-academic overflow-hidden border-navy/15 bg-white">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-navy p-8 text-white lg:col-span-4 lg:p-10">
                <div>
                  <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    From the Principal’s Desk
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                    Principal’s Message
                  </h2>
                  <div className="mt-4 h-0.5 w-14 bg-gold" />
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="font-serif text-lg font-semibold text-gold-200">
                    {cms.principalMessage.name}
                  </p>
                  <p className="mt-1 text-xs text-ivory/80">
                    {cms.principalMessage.designation}
                  </p>
                </div>
              </div>

              <div className="p-8 lg:col-span-8 lg:p-10">
                <blockquote className="rounded-lg border-l-4 border-gold bg-ivory p-5 font-serif text-base italic leading-relaxed text-navy">
                  {cms.principalMessage.quote}
                </blockquote>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
                  {cms.principalMessage.messageParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Vision & Mission */}
      <section className="section-padding bg-forest text-white">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Institutional Direction"
            title="Vision & Mission"
            align="center"
            light
          />
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-gold/30 bg-white/5 p-8 backdrop-blur-sm lg:col-span-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-gold-200">Our Vision</h3>
              <p className="mt-4 text-base leading-relaxed text-ivory/90">{cms.vision}</p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm lg:col-span-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-gold-200">Our Mission</h3>
              <ul className="mt-4 space-y-3">
                {cms.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-ivory/90 sm:text-base">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Our Inspiration */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Spiritual & Ethical Heritage"
            title="Our Inspiration"
            subtitle="The timeless ideals of Sri Ramakrishna, Holy Mother Sri Sarada Devi, and Swami Vivekananda illuminate every aspect of school life."
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {cms.inspirations.map((fig) => (
              <div
                key={fig.id}
                className="card-academic flex flex-col border-t-4 border-t-gold bg-ivory/60 p-7 text-center"
              >
                {fig.imageUrl && (
                  <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-white p-1.5 shadow-sm">
                    <img
                      src={fig.imageUrl}
                      alt={fig.name}
                      className="h-full w-full rounded-lg object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                )}
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-gold-700">
                    {fig.epithet}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">{fig.name}</h3>
                  <blockquote className="mt-4 font-serif text-base italic text-navy/90">
                    {fig.quote}
                  </blockquote>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                    {fig.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Academic Programs (Interactive Tabs) */}
      <AcademicProgramsSection />

      {/* 11. Academic Excellence */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="CBSE Educational Pathway"
              title="Academic Excellence"
              subtitle="Structured learning stages aligned with NCERT & CBSE pedagogy. Confirmed grade intake is published per official school circulars."
              className="mb-8"
            />
            <Link to="/academics" className="btn-outline-navy mb-8">
              Explore Curriculum
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {wings.map((wing) => (
              <ContentCard
                key={wing.id}
                title={wing.title}
                subtitle={wing.subtitle}
                description={wing.description}
                icon={<GraduationCap className="h-5 w-5" />}
                footer={
                  <p className="text-xs font-medium text-gold-700">{wing.statusNote}</p>
                }
              >
                <ul className="space-y-2 text-xs text-charcoal-500">
                  {wing.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </ContentCard>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Why Choose Our School */}
      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Distinctive Strengths"
            title="Why Choose Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)?"
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cms.whyChooseUs.map((item, idx) => (
              <div key={item.title} className="card-academic p-6">
                <span className="font-serif text-3xl font-bold text-gold">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Facilities and Infrastructure */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Learning Environment"
              title="Facilities & Infrastructure"
              subtitle="Purpose-built spaces verified and maintained by school administration."
              className="mb-8"
            />
            <Link to="/facilities" className="btn-outline-navy mb-8">
              View All Facilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.slice(0, 4).map((fac) => (
              <ContentCard
                key={fac.id}
                title={fac.title}
                subtitle={fac.category}
                description={fac.description}
                imageUrl={fac.imageUrl}
                icon={!fac.imageUrl ? <Building2 className="h-5 w-5" /> : undefined}
>>>>>>> origin/main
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
                    <Link to={home.about.primaryCta.path} className="btn-primary">
                      {home.about.primaryCta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  {home.about.secondaryCta.isVisible !== false && (
                    <Link to={home.about.secondaryCta.path} className="btn-outline-navy">
                      {home.about.secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* 7. About the School Summary Card */}
            {showAboutSummaryCard && (
              <div className="lg:col-span-5">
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
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
                        <span>
                          <strong className="font-semibold">{val.title}:</strong>{' '}
                          <span className="text-charcoal-500">{val.description}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. Principal's Message */}
      {isSectionVisible('home', 'principalMessage') && (
        <section className="section-padding bg-ivory">
          <div className="container-academic">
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
                    <div className="mt-4 h-0.5 w-14 bg-gold" />
                    {home.principalMessage.photoUrl && (
                      <div className="mt-6">
                        <DynamicImage
                          image={home.principalMessage.photoUrl}
                          fallbackAlt={home.principalMessage.name}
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
          </div>
        </section>
      )}

      {/* 8. Vision & Mission */}
      {isSectionVisible('home', 'visionMission') && (showVisionCard || showMissionCard) && (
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
                <div
                  className={`rounded-xl border border-gold/30 bg-white/5 p-8 backdrop-blur-sm ${
                    showMissionCard ? 'lg:col-span-5' : 'lg:col-span-12'
                  }`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                    <Compass className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-gold-200">
                    {home.visionMission.visionCard.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ivory/90">
                    {home.visionMission.visionCard.vision}
                  </p>
                </div>
              )}

              {showMissionCard && (
                <div
                  className={`rounded-xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm ${
                    showVisionCard ? 'lg:col-span-7' : 'lg:col-span-12'
                  }`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gold/20 text-gold">
                    <Sparkles className="h-6 w-6" />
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
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 9. Our Inspiration */}
      {isSectionVisible('home', 'inspirations') && inspirations.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-academic">
            <SectionHeading
              eyebrow={home.inspirations.eyebrow}
              title={home.inspirations.title}
              subtitle={home.inspirations.subtitle}
              align="center"
            />
            <div className="grid gap-8 md:grid-cols-3">
              {inspirations.map((fig) => (
                <div
                  key={fig.id}
                  className="card-academic flex flex-col border-t-4 border-t-gold bg-ivory/60 p-7 text-center"
                >
                  {fig.imageUrl && (
                    <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-white p-1.5 shadow-sm">
                      <DynamicImage
                        image={fig.imageUrl}
                        fallbackAlt={fig.name}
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
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">{fig.name}</h3>
                    <blockquote className="mt-4 font-serif text-base italic text-navy/90">
                      {fig.quote}
                    </blockquote>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {fig.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Academic Programs (Interactive Tabs) */}
      {isSectionVisible('home', 'academicPrograms') && (
        <AcademicProgramsSection
          config={academic.programs}
          ctaLabel={home.academicPrograms.ctaLabel}
          ctaPath={home.academicPrograms.ctaPath}
        />
      )}

      {/* 11. Academic Excellence */}
      {isSectionVisible('home', 'academicExcellence') && wings.length > 0 && (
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
                <Link to={home.academicExcellence.cta.path} className="btn-outline-navy mb-8">
                  {home.academicExcellence.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {wings.map((wing) => (
                <ContentCard
                  key={wing.id}
                  title={wing.title}
                  subtitle={wing.subtitle}
                  description={wing.description}
                  icon={<GraduationCap className="h-5 w-5" />}
                  footer={
                    <p className="text-xs font-medium text-gold-700">{wing.statusNote}</p>
                  }
                >
                  <ul className="space-y-2 text-xs text-charcoal-500">
                    {wing.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </ContentCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. Why Choose Our School */}
      {isSectionVisible('home', 'whyChooseUs') && whyChooseItems.length > 0 && (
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
                <div key={`${item.title}-${idx}`} className="card-academic p-6">
                  <span className="font-serif text-3xl font-bold text-gold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. Facilities and Infrastructure */}
      {isSectionVisible('home', 'facilities') && facilities.length > 0 && (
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
                <Link to={home.facilities.cta.path} className="btn-outline-navy mb-8">
                  {home.facilities.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((fac) => (
                <ContentCard
                  key={fac.id}
                  title={fac.title}
                  subtitle={fac.category}
                  description={fac.description}
                  imageUrl={fac.imageUrl}
                  icon={!fac.imageUrl ? <Building2 className="h-5 w-5" /> : undefined}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 14. Student Achievements & 15. Co-Curricular Activities */}
      {isSectionVisible('home', 'achievementsAndCoCurricular') &&
        (showAchievementsCol || showCoCurricularCol) && (
          <section className="section-padding bg-ivory">
            <div className="container-academic grid gap-12 lg:grid-cols-12">
              {/* Student Achievements */}
              {showAchievementsCol && (
                <div className={showCoCurricularCol ? 'lg:col-span-5' : 'lg:col-span-12'}>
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
                        <Award className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {home.achievementsAndCoCurricular.achievements.policyTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                        {home.achievementsAndCoCurricular.achievements.achievementsNote}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 14. Co-Curricular Activities */}
              {showCoCurricularCol && (
                <div className={showAchievementsCol ? 'lg:col-span-7' : 'lg:col-span-12'}>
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
                        to={home.achievementsAndCoCurricular.coCurricular.cta.path}
                        className="btn-outline-navy"
                      >
                        {home.achievementsAndCoCurricular.coCurricular.cta.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

      {/* 16. Latest News & Announcements + 17. Events & Celebrations */}
      {(showHomeNews || showHomeEvents) && (
        <section className="section-padding bg-white">
          <div className="container-academic space-y-16">
            {showHomeNews && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionHeading
                    eyebrow={home.news.eyebrow}
                    title={home.news.title}
                    className="mb-8"
                  />
                  {home.news.cta.isVisible !== false && (
                    <Link to={home.news.cta.path} className="btn-outline-navy mb-8">
                      {home.news.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {newsItems.map((item) => (
                    <NewsCard key={item.id} item={item} onSelect={setSelectedNews} />
                  ))}
                </div>
              </div>
            )}

            {showHomeEvents && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionHeading
                    eyebrow={home.events.eyebrow}
                    title={home.events.title}
                    className="mb-8"
                  />
                  {home.events.cta.isVisible !== false && (
                    <Link to={home.events.cta.path} className="btn-outline-navy mb-8">
                      {home.events.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {events.map((evt) => (
                    <EventCard key={evt.id} event={evt} onSelect={setSelectedEvent} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 18. Photo Gallery & 19. Video Gallery */}
      {isSectionVisible('home', 'gallery') && (showGalleryPhotos || showGalleryVideos) && (
        <section className="section-padding bg-ivory">
          <div className="container-academic space-y-14">
            {showGalleryPhotos && photos.length > 0 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionHeading
                    eyebrow={home.gallery.photoSection.eyebrow}
                    title={home.gallery.photoSection.title}
                    className="mb-8"
                  />
                  {home.gallery.photoSection.cta.isVisible !== false && (
                    <Link to={home.gallery.photoSection.cta.path} className="btn-outline-navy mb-8">
                      {home.gallery.photoSection.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                <GalleryGrid photos={photos} onPhotoClick={setActivePhoto} />
              </div>
            )}

            {showGalleryVideos && videos.length > 0 && (
              <div>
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
              </div>
            )}
          </div>
        </section>
      )}

      {/* 19. Admission Enquiry */}
      {isSectionVisible('home', 'admissionsEnquiry') && (
        <section className="section-padding bg-navy text-white">
          <div className="container-academic grid items-start gap-12 lg:grid-cols-12">
            <div className={showAdmissionForm ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <SectionHeading
                eyebrow={home.admissionsEnquiry.eyebrow}
                title={home.admissionsEnquiry.title}
                subtitle={home.admissionsEnquiry.admissionBannerNote}
                light
              />
              {home.admissionsEnquiry.highlights.length > 0 && (
                <div className="space-y-4 rounded-xl border border-white/15 bg-white/5 p-6 text-sm text-ivory/90">
                  {home.admissionsEnquiry.highlights.map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      {idx === 0 ? (
                        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      ) : (
                        <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      )}
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              )}
              {home.admissionsEnquiry.cta.isVisible !== false && (
                <Link to={home.admissionsEnquiry.cta.path} className="btn-gold mt-6">
                  {home.admissionsEnquiry.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            {showAdmissionForm && (
              <div className="text-charcoal lg:col-span-7">
                <AdmissionForm />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 20. What Parents Say (Testimonials Carousel) */}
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

      {/* 21. Contact Information */}
      {isSectionVisible('home', 'contact') && (
        <section className="section-padding bg-white">
          <div className="container-academic">
            <SectionHeading
              eyebrow={home.contact.eyebrow}
              title={home.contact.title}
              align="center"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="card-academic p-6">
                <MapPin className="h-6 w-6 text-gold-700" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Campus Address</h3>
                <p className="mt-2 text-sm text-charcoal-500">
                  {contactDetails.addressLine1}
                  <br />
                  {contactDetails.addressLine2}
                  <br />
                  {contactDetails.cityStatePin}
                </p>
              </div>

              <div className="card-academic p-6">
                <Phone className="h-6 w-6 text-gold-700" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Mobile</h3>
                <p className="mt-2 text-sm text-charcoal-500">
                  {contactDetails.phonePrimary}
                  <br />
                  {contactDetails.phoneAdmissions}
                </p>
              </div>

              <div className="card-academic p-6">
                <Mail className="h-6 w-6 text-gold-700" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Email</h3>
                <p className="mt-2 break-all text-sm text-charcoal-500">
                  <span className="font-semibold text-navy">Office Admin:</span>{' '}
                  {contactDetails.emailGeneral}
                  <br />
                  <span className="font-semibold text-navy">Principal:</span>{' '}
                  {contactDetails.emailAdmissions}
                </p>
              </div>

              <div className="card-academic p-6">
                <Clock className="h-6 w-6 text-gold-700" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Office Hours</h3>
                <p className="mt-2 text-sm text-charcoal-500">{contactDetails.officeHours}</p>
                <Link
                  to={home.contact.mapCtaPath}
                  className="mt-3 inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
                >
                  {home.contact.mapCtaLabel} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <ImageLightbox
        photo={activePhoto}
        photos={photos}
        onClose={() => setActivePhoto(null)}
        onSelect={setActivePhoto}
      />

      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="card-academic max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="badge-navy">{selectedNews.category}</span>
                <p className="mt-2 text-xs text-charcoal-400">
                  Published {formatDate(selectedNews.publishedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="rounded-full p-1.5 text-charcoal-500 hover:bg-navy/5"
                aria-label="Close notice"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-navy">
              {selectedNews.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
              {selectedNews.content}
            </p>
          </div>
        </div>
      )}

      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="card-academic max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="badge-gold">{selectedEvent.category}</span>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="rounded-full p-1.5 text-charcoal-500 hover:bg-navy/5"
                aria-label="Close event details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-navy">
              {selectedEvent.title}
            </h2>
            <p className="mt-2 text-xs font-medium text-gold-700">
              {formatDate(selectedEvent.date)} • {selectedEvent.time} • {selectedEvent.venue}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
              {selectedEvent.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
