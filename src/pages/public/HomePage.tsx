import React, { useEffect, useState } from 'react';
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
import { AdmissionForm } from '@/components/forms/AdmissionForm';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import {
  useAcademicWings,
  useEvents,
  useFacilities,
  useGallery,
  useHomeContent,
  useNews,
} from '@/hooks/usePublicContent';
import type { EventItem, GalleryPhoto, NewsItem } from '@/types';
import { formatDate } from '@/utils/formatters';

export const HomePage: React.FC = () => {
  const { data: cms, isLoading: cmsLoading } = useHomeContent();
  const { data: wings = [] } = useAcademicWings();
  const { data: facilities = [] } = useFacilities();
  const { data: newsRes } = useNews({ pageSize: 3 });
  const { data: eventsRes } = useEvents({ pageSize: 3 });
  const { data: gallery } = useGallery();
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (cms?.seo[0]?.title) {
      document.title = cms.seo[0].title;
    }
  }, [cms]);

  if (cmsLoading || !cms) {
    return <LoadingSpinner fullPage label="Loading school portal..." />;
  }

  const newsItems = newsRes?.items ?? [];
  const events = eventsRes?.items ?? [];
  const photos = gallery?.photos.slice(0, 3) ?? [];
  const videos = gallery?.videos.slice(0, 2) ?? [];

  return (
    <div>
      {/* 4. Full-width Hero Banner */}
      <HeroBanner config={cms.hero} />

      {/* 5. Welcome Message */}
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
            title="Why Choose Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)?"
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
              />
            ))}
          </div>
        </div>
      </section>

      {/* 14. Student Achievements & 15. Co-Curricular Activities */}
      <section className="section-padding bg-ivory">
        <div className="container-academic grid gap-12 lg:grid-cols-12">
          {/* Student Achievements */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Honours & Milestones"
              title="Student Achievements"
            />
            {cms.achievements.length > 0 ? (
              <div className="space-y-4">
                {cms.achievements.map((ach) => (
                  <div key={ach.id} className="card-academic p-5">
                    <div className="flex items-center justify-between">
                      <span className="badge-gold">{ach.category}</span>
                      <span className="text-xs font-semibold text-navy">{ach.year}</span>
                    </div>
                    <h4 className="mt-2 font-serif text-lg font-semibold text-navy">{ach.title}</h4>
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
                  Academic Council Verification Policy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                  {cms.achievementsNote}
                </p>
              </div>
            )}
          </div>

          {/* 14. Co-Curricular Activities */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Holistic Development"
              title="Co-Curricular Activities"
              subtitle="Balanced formation of body, mind, and social conscience."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {cms.coCurricularHighlights.map((act) => (
                <div key={act.title} className="card-academic p-5">
                  <span className="badge-forest">{act.category}</span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-navy">{act.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                    {act.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/campus-life" className="btn-outline-navy">
                Explore Campus Life
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Latest News & Announcements + 17. Events & Celebrations */}
      <section className="section-padding bg-white">
        <div className="container-academic space-y-16">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Official Updates"
                title="Latest News & Announcements"
                className="mb-8"
              />
              <Link to="/news-events" className="btn-outline-navy mb-8">
                All Notices & Circulars
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {newsItems.map((item) => (
                <NewsCard key={item.id} item={item} onSelect={setSelectedNews} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Calendar & Observances"
                title="Events & Celebrations"
                className="mb-8"
              />
              <Link to="/news-events" className="btn-outline-navy mb-8">
                Full Events Calendar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {events.map((evt) => (
                <EventCard key={evt.id} event={evt} onSelect={setSelectedEvent} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 18. Photo Gallery & 19. Video Gallery */}
      <section className="section-padding bg-ivory">
        <div className="container-academic space-y-14">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Campus Glimpses"
                title="Photo Gallery"
                className="mb-8"
              />
              <Link to="/gallery" className="btn-outline-navy mb-8">
                Open Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <GalleryGrid photos={photos} onPhotoClick={setActivePhoto} />
          </div>

          <div>
            <SectionHeading
              eyebrow="Audio-Visual Archives"
              title="Video Gallery"
              className="mb-8"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {videos.map((video) => (
                <VideoPlayer key={video.id} video={video} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 19. Admission Enquiry */}
      <section className="section-padding bg-navy text-white">
        <div className="container-academic grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Join Our Community"
              title="Admissions Enquiry"
              subtitle={cms.admissionBannerNote}
              light
            />
            <div className="space-y-4 rounded-xl border border-white/15 bg-white/5 p-6 text-sm text-ivory/90">
              <div className="flex items-start gap-3">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p>
                  Transparent admission procedure guided by official school circulars and CBSE
                  guidelines.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p>
                  Personalised campus orientation and parent-school interaction prior to enrolment.
                </p>
              </div>
            </div>
            <Link to="/admissions" className="btn-gold mt-6">
              View Full Admissions Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="text-charcoal lg:col-span-7">
            <AdmissionForm />
          </div>
        </div>
      </section>

      {/* 20. What Parents Say (Testimonials Carousel) */}
      <ParentTestimonialsCarousel testimonials={cms.testimonials} />

      {/* 21. Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Visit or Reach Us"
            title="Contact Information"
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card-academic p-6">
              <MapPin className="h-6 w-6 text-gold-700" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Campus Address</h3>
              <p className="mt-2 text-sm text-charcoal-500">
                {cms.contact.addressLine1}
                <br />
                {cms.contact.addressLine2}
                <br />
                {cms.contact.cityStatePin}
              </p>
            </div>

            <div className="card-academic p-6">
              <Phone className="h-6 w-6 text-gold-700" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Mobile</h3>
              <p className="mt-2 text-sm text-charcoal-500">
                {cms.contact.phonePrimary}
                <br />
                {cms.contact.phoneAdmissions}
              </p>
            </div>

            <div className="card-academic p-6">
              <Mail className="h-6 w-6 text-gold-700" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Email</h3>
              <p className="mt-2 break-all text-sm text-charcoal-500">
                <span className="font-semibold text-navy">Office Admin:</span>{' '}
                {cms.contact.emailGeneral}
                <br />
                <span className="font-semibold text-navy">Principal:</span>{' '}
                {cms.contact.emailAdmissions}
              </p>
            </div>

            <div className="card-academic p-6">
              <Clock className="h-6 w-6 text-gold-700" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-navy">Office Hours</h3>
              <p className="mt-2 text-sm text-charcoal-500">{cms.contact.officeHours}</p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
              >
                Open Map & Enquiry Form <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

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
