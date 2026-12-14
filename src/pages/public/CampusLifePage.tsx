import React from 'react';
import { Award, HeartHandshake, Music, Sparkles, Sun, Trophy, Users } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import heroCampusImg from '@/assets/hero-campus.jpg';
import assemblyImg from '@/assets/campus-assembly.jpg';

const CAMPUS_LIFE_PILLARS = [
  {
    title: 'Sports & Athletics',
    category: 'Physical Vitality',
    description:
      'Structured outdoor sports, track athletics, and house games cultivating stamina, teamwork, and fair play.',
    icon: <Trophy className="h-5 w-5" />,
  },
  {
    title: 'Yoga & Meditation',
    category: 'Inner Stillness',
    description:
      'Daily morning pranayama, surya namaskar, and guided quiet meditation in our open-air pavilion to strengthen concentration.',
    icon: <Sun className="h-5 w-5" />,
  },
  {
    title: 'Cultural Programmes',
    category: 'Arts & Heritage',
    description:
      'Classical music, recitation, theatre, and traditional fine arts fostering aesthetic sensitivity and stage confidence.',
    icon: <Music className="h-5 w-5" />,
  },
  {
    title: 'Celebrations & Observances',
    category: 'Institutional Spirit',
    description:
      'Thoughtful observances of National Youth Day, Independence Day, Republic Day, Teachers’ Day, and Guru Jayantis.',
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: 'Student Clubs & Activities',
    category: 'Co-Curricular',
    description:
      'Science Inquiry Club, Literary & Debating Circle, Eco-Club, and Mathematics Society encouraging peer collaboration.',
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: 'Community Service (Seva)',
    category: 'Social Responsibility',
    description:
      'Age-appropriate neighbourhood outreach, campus greening, and sharing drives embodying “Service to Man is Service to God.”',
    icon: <HeartHandshake className="h-5 w-5" />,
  },
  {
    title: 'Inter-House & Academic Competitions',
    category: 'Healthy Excellence',
    description:
      'Elocution, quiz, science exhibition, and sports meets designed to build confidence and gracious sportsmanship.',
    icon: <Award className="h-5 w-5" />,
  },
];

export const CampusLifePage: React.FC = () => {
  return (
    <div>
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Student Formation
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">Campus Life</h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">
            Every day on campus balances intellectual rigour with yoga, cultural expression,
            outdoor sports, and selfless community service.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-academic grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Daily Rhythm"
              title="A Harmonious Environment for Mind & Body"
            />
            <p className="text-base leading-relaxed text-charcoal-500">
              In the Ramakrishna Mission tradition, campus life is itself an educator. Students
              begin the morning with serene assembly prayers and yoga before transitioning into
              interactive classrooms, science laboratories, library reading periods, and afternoon
              athletics.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <img
              src={assemblyImg}
              alt="Morning Yoga Pavilion"
              className="h-56 w-full rounded-xl object-cover shadow-card"
            />
            <img
              src={heroCampusImg}
              alt="Campus Lawn and Academic Building"
              className="h-56 w-full rounded-xl object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <SectionHeading
            eyebrow="Co-Curricular Pillars"
            title="Sports, Yoga, Culture & Seva"
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_LIFE_PILLARS.map((item) => (
              <ContentCard
                key={item.title}
                title={item.title}
                subtitle={item.category}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
