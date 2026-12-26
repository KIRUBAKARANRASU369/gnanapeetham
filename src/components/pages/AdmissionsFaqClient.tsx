'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import type { VisibleFaqItem } from '@/types/websiteContent';

interface AdmissionsFaqClientProps {
  faqs: VisibleFaqItem[];
}

export const AdmissionsFaqClient: React.FC<AdmissionsFaqClientProps> = ({ faqs }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openFaqId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        const buttonId = `faq-btn-${faq.id}`;

        return (
          <div key={faq.id} className="card-academic overflow-hidden">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-ivory/60"
            >
              <span className="flex items-center gap-2.5 font-serif text-base font-semibold text-navy">
                <HelpCircle className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                {faq.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-navy transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="border-t border-navy/10 bg-ivory/40 px-5 py-4 text-sm leading-relaxed text-charcoal-500"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
