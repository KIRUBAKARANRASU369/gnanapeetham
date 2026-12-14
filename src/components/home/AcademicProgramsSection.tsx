import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  FlaskConical,
  HeartHandshake,
  Languages,
  Palette,
  Puzzle,
  Sparkles,
  Users,
} from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import earlyYearsImg from '@/assets/program-early-years.jpg';
import primaryImg from '@/assets/program-primary.jpg';
import assemblyImg from '@/assets/campus-assembly.jpg';
import libraryImg from '@/assets/facility-library.jpg';
import scienceImg from '@/assets/facility-science.jpg';

interface LearningFeature {
  title: string;
  detail: string;
  icon: React.ReactNode;
}

interface ProgramTab {
  id: 'early-years' | 'primary' | 'middle-primary';
  tabLabel: string;
  stageTitle: string;
  ageGroup: string;
  nepStage: string;
  description: string;
  features: LearningFeature[];
  activities: string[];
  photos: { src: string; alt: string; caption: string }[];
}

const ACADEMIC_PROGRAMS: ProgramTab[] = [
  {
    id: 'early-years',
    tabLabel: 'Early Years (Pre-KG – UKG)',
    stageTitle: 'Early Years Programme (Pre-KG – UKG)',
    ageGroup: 'Ages 3 – 6 Years',
    nepStage: 'NEP Foundational Stage',
    description:
      'A joyful and nurturing start to school through play, exploration and discovery.',
    features: [
      {
        title: 'Play-Based Learning',
        detail: 'Montessori-inspired tactile kits and guided free play that spark natural curiosity.',
        icon: <Puzzle className="h-4 w-4" />,
      },
      {
        title: 'Language & Early Literacy',
        detail: 'Phonics, picture storytelling, rhymes, and joyful conversation skills.',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        title: 'Numeracy & Problem Solving',
        detail: 'Counting beads, pattern matching, shapes, and sorting through hands-on discovery.',
        icon: <Calculator className="h-4 w-4" />,
      },
      {
        title: 'Creativity & Expression',
        detail: 'Drawing, clay modelling, music, rhythm, and imaginative role play.',
        icon: <Palette className="h-4 w-4" />,
      },
      {
        title: 'Values & Social Skills',
        detail: 'Sharing, gratitude, morning prayer circles, and gentle mindfulness habits.',
        icon: <HeartHandshake className="h-4 w-4" />,
      },
    ],
    activities: [
      'Storytelling & Puppet Circle',
      'Montessori Sensory & Block Play',
      'Nature Walks & Campus Gardening',
      'Action Rhymes, Art & Craft',
    ],
    photos: [
      {
        src: earlyYearsImg,
        alt: 'Early Years classroom with wooden Montessori learning toys and storybooks',
        caption: 'Joyful Early Years Learning Space',
      },
      {
        src: assemblyImg,
        alt: 'Serene open courtyard for morning prayer and gentle movement',
        caption: 'Serene Courtyard & Morning Circle',
      },
    ],
  },
  {
    id: 'primary',
    tabLabel: 'Primary (Grades 1–2)',
    stageTitle: 'Primary Programme (Grades 1 – 2)',
    ageGroup: 'Ages 6 – 8 Years',
    nepStage: 'NEP Foundational Consolidation',
    description:
      'Building strong foundational reading, mathematical thinking, curiosity and joyful classroom habits with caring mentorship.',
    features: [
      {
        title: 'Reading & Multilingual Fluency',
        detail: 'Guided reading circles, vocabulary building, and expressive speaking & writing.',
        icon: <Languages className="h-4 w-4" />,
      },
      {
        title: 'Conceptual Mathematics',
        detail: 'Abacus, number sense, mental math games, and real-world problem activities.',
        icon: <Calculator className="h-4 w-4" />,
      },
      {
        title: 'Environmental Discovery',
        detail: 'Observing plants, seasons, health, and community life through experiential projects.',
        icon: <Compass className="h-4 w-4" />,
      },
      {
        title: 'Arts, Yoga & Movement',
        detail: 'Daily yogasanas, classical music, rhythmic movement, and creative art journals.',
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        title: 'Character & Responsibility',
        detail: 'Truthfulness, neatness, helping peers, and mindful listening in daily assemblies.',
        icon: <Users className="h-4 w-4" />,
      },
    ],
    activities: [
      'Guided Library Reading Hour',
      'Abacus & Math Manipulative Labs',
      'Show-and-Tell & Elocution',
      'Yoga, Music & Group Games',
    ],
    photos: [
      {
        src: primaryImg,
        alt: 'Primary Grades 1 and 2 classroom with wooden desks, abacus, and storybooks',
        caption: 'Primary Interactive Classroom',
      },
      {
        src: libraryImg,
        alt: 'School reading library with sunlit windows and bookshelves',
        caption: 'Central Reading Library',
      },
    ],
  },
  {
    id: 'middle-primary',
    tabLabel: 'Middle Primary (Grades 3–5)',
    stageTitle: 'Middle Primary Programme (Grades 3 – 5)',
    ageGroup: 'Ages 8 – 11 Years',
    nepStage: 'NEP Preparatory Stage',
    description:
      'Transitioning learners from concrete exploration to structured scientific inquiry, analytical reasoning, and confident expression.',
    features: [
      {
        title: 'Inquiry-Driven Science',
        detail: 'Hands-on observations, simple experiments, and environmental stewardship projects.',
        icon: <FlaskConical className="h-4 w-4" />,
      },
      {
        title: 'Applied Math & Logical Reasoning',
        detail: 'Multi-step problem solving, geometry models, fractions, and mental agility.',
        icon: <Calculator className="h-4 w-4" />,
      },
      {
        title: 'Language & Creative Writing',
        detail: 'Comprehension, grammar mastery, debate, and bilingual literary appreciation.',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        title: 'Digital & Library Research',
        detail: 'Guided library reference work, project presentations, and responsible digital skills.',
        icon: <Compass className="h-4 w-4" />,
      },
      {
        title: 'Leadership & Seva Spirit',
        detail: 'House activities, teamwork, Vivekananda youth stories, and community care.',
        icon: <HeartHandshake className="h-4 w-4" />,
      },
    ],
    activities: [
      'Science Discovery & Model Building',
      'Reading Week & Book Reviews',
      'Inter-House Quiz & Elocution',
      'Yoga, Athletics & Cultural Clubs',
    ],
    photos: [
      {
        src: scienceImg,
        alt: 'Science discovery laboratory with microscopes and learning workstations',
        caption: 'Hands-On Science Discovery Lab',
      },
      {
        src: libraryImg,
        alt: 'Central library supporting reading and project exploration',
        caption: 'Library & Guided Research',
      },
    ],
  },
];

export const AcademicProgramsSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<ProgramTab['id']>('early-years');
  const activeProgram =
    ACADEMIC_PROGRAMS.find((p) => p.id === activeTabId) ?? ACADEMIC_PROGRAMS[0];

  return (
    <section className="section-padding bg-ivory">
      <div className="container-academic">
        <SectionHeading
          eyebrow="Progressive CBSE Pathway"
          title="Academic Programs"
          subtitle="A strong CBSE foundation with age-appropriate, experiential and progressive learning."
          align="center"
        />

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label="Academic program stages"
          className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-gold/35 bg-white p-2 shadow-card"
        >
          {ACADEMIC_PROGRAMS.map((program) => {
            const isSelected = program.id === activeTabId;
            return (
              <button
                key={program.id}
                type="button"
                role="tab"
                id={`tab-${program.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${program.id}`}
                onClick={() => setActiveTabId(program.id)}
                className={`flex-1 rounded-xl px-4 py-3 font-heading text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-navy text-white shadow-sm ring-2 ring-gold/60'
                    : 'bg-ivory/60 text-navy hover:bg-gold-50 hover:text-navy-900'
                }`}
              >
                {program.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Program Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            role="tabpanel"
            id={`panel-${activeProgram.id}`}
            aria-labelledby={`tab-${activeProgram.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="rounded-3xl border border-gold/30 bg-white p-6 shadow-elevated sm:p-8 lg:p-10"
          >
            <div className="grid items-start gap-10 lg:grid-cols-12">
              {/* Left: Description, Age Group, Five Learning Features */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="badge-gold">{activeProgram.ageGroup}</span>
                    <span className="badge-navy">{activeProgram.nepStage}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-navy sm:text-3xl">
                    {activeProgram.stageTitle}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-500">
                    {activeProgram.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                    Five Core Learning Features
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeProgram.features.map((feat, idx) => (
                      <div
                        key={feat.title}
                        className={`flex items-start gap-3 rounded-2xl border border-gold/25 bg-ivory/75 p-4 transition hover:border-gold/60 ${
                          idx === activeProgram.features.length - 1 ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                          {feat.icon}
                        </div>
                        <div>
                          <p className="font-serif text-base font-semibold text-navy">
                            {feat.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-charcoal-500">
                            {feat.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Photographs & Learning Activities */}
              <div className="space-y-5 lg:col-span-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {activeProgram.photos.map((photo, index) => (
                    <figure
                      key={photo.caption}
                      className="group relative overflow-hidden rounded-2xl border border-gold/30 bg-ivory shadow-sm"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          index === 0 ? 'h-56 sm:h-60' : 'h-44'
                        }`}
                        loading="lazy"
                      />
                      <figcaption className="border-t border-gold/20 bg-ivory/95 px-4 py-2 font-heading text-xs font-semibold text-navy">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <div className="rounded-2xl border border-gold/30 bg-ivory p-5">
                  <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                    Key Learning Activities
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-navy">
                    {activeProgram.activities.map((activity) => (
                      <li key={activity} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/academics"
                    className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:text-gold-700"
                  >
                    Explore Full CBSE Curriculum
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
