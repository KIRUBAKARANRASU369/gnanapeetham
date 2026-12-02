import React from 'react';
import { BookOpen, Calendar, CheckCircle2, ClipboardCheck, FileText, Lightbulb } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAcademicWings, useHomeContent } from '@/hooks/usePublicContent';

export const AcademicsPage: React.FC = () => {
  const { data: wings = [], isLoading: wingsLoading } = useAcademicWings();
  const { data: cms, isLoading: cmsLoading } = useHomeContent();

  if (wingsLoading || cmsLoading) {
    return <LoadingSpinner fullPage label="Loading academic framework..." />;
  }

  return (
    <div>
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Academic Excellence
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Curriculum & Pedagogical Framework
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">
            Thoughtfully structured instruction blending NCERT/CBSE academic clarity with
            concentration, inquiry, and character formation.
          </p>
        </div>
      </section>

      {/* Academic Philosophy & Curriculum Notice */}
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Academic Philosophy"
              title="Assimilation of Ideas, Not Mere Memorisation"
            />
            <p className="text-base leading-relaxed text-charcoal-500">
              Our academic philosophy draws directly from Swami Vivekananda’s principle that true
              education builds concentration of mind and independent reasoning. Classrooms prioritize
              conceptual understanding, questioning, reading depth, and practical observation over
              rote recall.
            </p>
            <div className="mt-6 rounded-lg border border-gold/40 bg-gold-50/60 p-5 text-sm text-navy">
              <strong>Curriculum & Grade Confirmation Notice:</strong> Specific grade-level intake,
              subject combinations, and CBSE affiliation codes are published strictly as confirmed
              by school management through official circulars and the Website CMS.
            </div>
          </div>

          <div className="card-academic bg-ivory p-7 lg:col-span-5">
            <Lightbulb className="h-6 w-6 text-gold-700" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">
              Teaching Methodologies
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-500">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>Experiential & inquiry-led classroom sessions aligned with NEP 2020.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>Interactive smart-board visualisations and laboratory demonstrations.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>Small-group mentoring, guided reading, and remedial academic support.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>Integration of ethics, mindfulness, and Indian knowledge traditions.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Primary, Middle, Secondary */}
      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Academic Wings"
            title="Primary, Middle & Secondary Education"
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {wings.map((wing) => (
              <ContentCard
                key={wing.id}
                title={wing.title}
                subtitle={wing.subtitle}
                description={wing.description}
                icon={<BookOpen className="h-5 w-5" />}
                footer={<p className="text-xs font-medium text-gold-700">{wing.statusNote}</p>}
              >
                <ul className="space-y-2 text-xs text-charcoal-500">
                  {wing.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ContentCard>
            ))}
          </div>
        </div>
      </section>

      {/* Examination System, Academic Calendar, Learning Resources */}
      <section className="section-padding bg-white">
        <div className="container-academic grid gap-8 md:grid-cols-3">
          <div className="card-academic p-7">
            <ClipboardCheck className="h-7 w-7 text-navy" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
              Examination & Assessment System
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
              Assessment combines continuous formative observations, practical notebooks, project
              presentations, periodic assessments, and term examinations in accordance with CBSE
              holistic progress guidelines.
            </p>
          </div>

          <div className="card-academic p-7">
            <Calendar className="h-7 w-7 text-gold-700" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">Academic Calendar</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
              The annual academic calendar outlines term dates, periodic assessments, parent-teacher
              conferences, and cultural observances. Published each session by the Principal’s Office.
            </p>
          </div>

          <div className="card-academic p-7">
            <FileText className="h-7 w-7 text-forest" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">Learning Resources</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
              Enrolled students access curated NCERT references, lab manuals, and digital study
              materials through the Central Library and the Student Portal.
            </p>
            {cms && cms.documents.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-navy/10 pt-3 text-xs">
                {cms.documents.map((doc) => (
                  <li key={doc.id} className="font-medium text-navy">
                    • {doc.title}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
