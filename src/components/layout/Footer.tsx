import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SchoolEmblem } from '@/components/common/SchoolEmblem';
import { SocialLinksBar } from '@/components/common/SocialLinksBar';
import { useHomeContent } from '@/hooks/usePublicContent';

export const Footer: React.FC = () => {
  const { data: cms } = useHomeContent();
  const contact = cms?.contact;

  return (
    <footer className="border-t-4 border-gold bg-navy-900 text-ivory/85">
      <div className="container-academic py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolEmblem className="h-14 w-14 shrink-0" onDark />
              <div>
                <h3 className="font-serif text-base font-bold text-white">
                  Sri Ramakrishna Mission
                </h3>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
                  Vivekananda Jnanapeetham (CBSE)
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              “Education is the manifestation of the perfection already in man.” — Swami Vivekananda
            </p>
            <p className="text-xs text-gold-200">
              {contact?.affiliationLabel ?? 'Holistic Value-Based CBSE School'}
            </p>
            <div className="pt-1">
              <p className="mb-2.5 font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                Follow Us
              </p>
              <SocialLinksBar links={contact?.socialLinks} variant="dark" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-gold">
                  About the Institution
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-gold">
                  Academics & Curriculum
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-gold">
                  Admissions Procedure
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-gold">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link to="/campus-life" className="hover:text-gold">
                  Campus Life & Values
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Resources */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Community & Portals
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/news-events" className="hover:text-gold">
                  News, Events & Circulars
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-gold">
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold">
                  Contact & Directions
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-gold">
                  Student / Parent / Staff Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Campus Office
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {contact?.addressLine1 ?? 'Pazhaveri Village, Thirumukkudal,'}
                  <br />
                  {contact?.addressLine2 ?? 'Uthiramerur Taluk, Kanchipuram District,'}
                  <br />
                  {contact?.cityStatePin ?? 'Tamil Nadu – 631606, India.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {contact?.phonePrimary ?? '+91 9003222725'}
                  {contact?.phoneAdmissions ? `, ${contact.phoneAdmissions}` : ''}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all text-xs leading-relaxed">
                  Office Admin: {contact?.emailGeneral ?? 'officeadmin.rkmcbse@gmail.com'}
                  <br />
                  Principal: {contact?.emailAdmissions ?? 'principal.rkmcbse@gmail.com'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-xs leading-relaxed">
                  {contact?.officeHours ?? 'Mon–Sat: 8:30 AM – 3:30 PM'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-950/30 py-5">
        <div className="container-academic flex flex-col items-center justify-between gap-3 text-xs text-ivory/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE). All rights reserved.
          </p>
          <p className="font-heading tracking-wide text-gold-200">
            Education for Excellence. Values for Life.
          </p>
        </div>
      </div>
    </footer>
  );
};
