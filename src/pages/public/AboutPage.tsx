import React from 'react';
import { BookOpen, CheckCircle2, Compass, ShieldCheck, Users } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useHomeContent } from '@/hooks/usePublicContent';

export const AboutPage: React.FC = () => {
  const { data: cms, isLoading } = useHomeContent();

  if (isLoading || !cms) {
    return <LoadingSpinner fullPage label="Loading institutional profile..." />;
  }

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            About the Institution
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Heritage, Philosophy & Values
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">
            Guided by the Ramakrishna Mission ideal of <em>Atmano Mokshartham Jagad Hitaya Cha</em>{' '}
            — for one’s own spiritual upliftment and the welfare of the world.
          </p>
        </div>
      </section>

      {/* About & Institutional History */}
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <SectionHeading eyebrow="Institutional Profile" title="About Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)" />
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
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-ivory">
        <div className="container-academic grid gap-8 md:grid-cols-2">
          <div className="card-academic p-8">
            <Compass className="h-7 w-7 text-gold-700" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-500">{cms.vision}</p>
          </div>
          <div className="card-academic p-8">
            <ShieldCheck className="h-7 w-7 text-forest" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">Our Mission</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal-500">
              {cms.mission.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & School Values */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Foundational Pillars"
            title="Educational Philosophy & Core Values"
            subtitle="We believe intellectual competence without moral character is incomplete."
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cms.coreValues.map((val) => (
              <div key={val.title} className="card-academic bg-ivory/60 p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{val.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Inspiration */}
      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Guiding Ideals"
            title="Our Inspiration"
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {cms.inspirations.map((fig) => (
              <div key={fig.id} className="card-academic flex flex-col p-7 text-center">
                {fig.imageUrl && (
                  <div className="mx-auto mb-5 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-xl border border-gold/35 bg-ivory p-1.5 shadow-sm">
                    <img
                      src={fig.imageUrl}
                      alt={fig.name}
                      className="h-full w-full rounded-lg object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col items-center">
                  <span className="badge-gold">{fig.epithet}</span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">{fig.name}</h3>
                  <p className="mt-3 font-serif italic text-navy/90">{fig.quote}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-500">{fig.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message & Management Info */}
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-10 lg:grid-cols-12">
          <div className="card-academic p-8 lg:col-span-7">
            <span className="badge-navy">Leadership Message</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-navy">
              Principal’s Message
            </h2>
            <p className="mt-1 text-sm font-medium text-gold-700">
              {cms.principalMessage.name} — {cms.principalMessage.designation}
            </p>
            <blockquote className="mt-5 border-l-4 border-gold pl-4 font-serif italic text-navy">
              {cms.principalMessage.quote}
            </blockquote>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal-500">
              {cms.principalMessage.messageParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="card-academic bg-navy p-8 text-white lg:col-span-5">
            <Users className="h-7 w-7 text-gold" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">
              School Management & Governance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/85">
              Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) is administered by a dedicated Managing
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
