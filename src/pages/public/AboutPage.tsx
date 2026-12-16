import React from 'react';
import { BookOpen, CheckCircle2, Compass, ShieldCheck, Users } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DynamicImage } from '@/components/common/DynamicImage';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';

export const AboutPage: React.FC = () => {
  usePageSeo('about');
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const home = websiteContent.menu.home;
  const about = websiteContent.menu.aboutus;
  const contact = websiteContent.menu.contact.contactDetails;
  const banner = about.banner;

  const showVision = isSectionVisible('about', 'vision');
  const showMission = isSectionVisible('about', 'mission');
  const showPrincipal = isSectionVisible('about', 'principalMessage');
  const showManagement = isSectionVisible('about', 'management');
  const showHistoryCard = about.introduction.historyCard.isVisible !== false;

  const coreValues = about.coreValues.items.filter((v) => v.isVisible !== false);
  const inspirations = home.inspirations.items.filter((fig) => fig.isVisible !== false);

  return (
    <div>
      {/* Page Banner */}
      {isSectionVisible('about', 'banner') && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {banner.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {banner.subtitle}
            </p>
          </div>
        </section>
      )}

      {/* About & Institutional History */}
<<<<<<< HEAD
      {isSectionVisible('about', 'introduction') && (
        <section className="section-padding bg-white">
          <div className="container-academic grid gap-12 lg:grid-cols-12">
            <div className={`space-y-4 ${showHistoryCard ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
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
=======
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <SectionHeading eyebrow="Institutional Profile" title="About Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)" />
            {cms.welcomeBody.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-charcoal-500">
                {p}
              </p>
            ))}
            <p className="text-base leading-relaxed text-charcoal-500">{cms.aboutSummary}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="card-academic border-t-4 border-t-gold bg-ivory p-7">
              <div className="flex items-center gap-2.5 text-navy">
                <BookOpen className="h-5 w-5 text-gold-700" />
                <h3 className="font-serif text-2xl font-semibold">Institutional History</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-500">
                Established as a new-generation CBSE school inspired by the educational movement
                initiated by Swami Vivekananda in 1897, the institution carries forward over a
                century of Ramakrishna Mission commitment to character-building, scientific
                temperament, and selfless civic service.
              </p>
              <p className="mt-3 text-xs font-medium text-gold-700">
                {cms.contact.affiliationLabel}
>>>>>>> origin/main
              </p>
            </div>

            {showHistoryCard && (
              <div className="lg:col-span-5">
                <div className="card-academic border-t-4 border-t-gold bg-ivory p-7">
                  <div className="flex items-center gap-2.5 text-navy">
                    <BookOpen className="h-5 w-5 text-gold-700" />
                    <h3 className="font-serif text-2xl font-semibold">
                      {about.introduction.historyCard.institutionalHistoryTitle}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal-500">
                    {about.introduction.historyCard.institutionalHistoryBody}
                  </p>
                  <p className="mt-3 text-xs font-medium text-gold-700">
                    {contact.affiliationLabel}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Vision & Mission */}
      {(showVision || showMission) && (
        <section className="section-padding bg-ivory">
          <div
            className={`container-academic grid gap-8 ${showVision && showMission ? 'md:grid-cols-2' : ''}`}
          >
            {showVision && (
              <div className="card-academic p-8">
                <Compass className="h-7 w-7 text-gold-700" />
                <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                  {about.vision.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-500">
                  {home.visionMission.visionCard.vision}
                </p>
              </div>
            )}
            {showMission && (
              <div className="card-academic p-8">
                <ShieldCheck className="h-7 w-7 text-forest" />
                <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                  {about.mission.title}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-charcoal-500">
                  {home.visionMission.missionCard.mission.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Educational Philosophy & School Values */}
      {isSectionVisible('about', 'coreValues') && coreValues.length > 0 && (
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
                <div key={`${val.title}-${idx}`} className="card-academic bg-ivory/60 p-6">
                  <h3 className="font-serif text-xl font-semibold text-navy">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

<<<<<<< HEAD
      {/* Our Inspiration */}
      {isSectionVisible('about', 'inspirations') && inspirations.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-academic">
            <SectionHeading
              eyebrow={about.inspirations.eyebrow}
              title={about.inspirations.title}
              align="center"
            />
            <div className="grid gap-8 md:grid-cols-3">
              {inspirations.map((fig) => (
                <div key={fig.id} className="card-academic flex flex-col p-7 text-center">
                  {fig.imageUrl && (
                    <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-ivory p-1.5 shadow-sm">
                      <DynamicImage
                        image={fig.imageUrl}
                        fallbackAlt={fig.name}
                        containerClassName="h-full w-full rounded-lg"
                        imgClassName="h-full w-full rounded-lg object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col items-center">
                    <span className="badge-gold">{fig.epithet}</span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">{fig.name}</h3>
                    <p className="mt-3 font-serif italic text-navy/90">{fig.quote}</p>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {fig.description}
                    </p>
                  </div>
                </div>
              ))}
=======
          <div className="card-academic bg-navy p-8 text-white lg:col-span-5">
            <Users className="h-7 w-7 text-gold" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">
              School Management & Governance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/85">
              Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) is administered by a dedicated Managing
              Committee comprising monastic trustees, educationists, and parent representatives in
              accordance with CBSE governance norms.
            </p>
            <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
              <div>
                <p className="font-heading text-xs uppercase tracking-wider text-gold">
                  Governing Trust
                </p>
                <p className="mt-0.5 text-ivory/90">
                  Ramakrishna Mission / School Managing Committee (Configurable via CMS)
                </p>
              </div>
              <div>
                <p className="font-heading text-xs uppercase tracking-wider text-gold">
                  Administrative Office
                </p>
                <p className="mt-0.5 text-ivory/90">{cms.contact.officeHours}</p>
              </div>
>>>>>>> origin/main
            </div>
          </div>
        </section>
      )}

      {/* Principal's Message & Management Info */}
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
                <Users className="h-7 w-7 text-gold" />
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
  );
};
