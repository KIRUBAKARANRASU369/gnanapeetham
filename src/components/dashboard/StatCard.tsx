import React from 'react';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: React.ReactNode;
  accent?: 'navy' | 'gold' | 'forest';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  sublabel,
  icon,
  accent = 'navy',
}) => {
  const accentStyles = {
    navy: 'bg-navy/5 text-navy',
    gold: 'bg-gold-50 text-gold-700',
    forest: 'bg-forest-50 text-forest',
  };

  return (
    <div className="card-academic p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-charcoal-400">
            {label}
          </p>
          <p className="mt-2 font-serif text-3xl font-bold text-navy">{value}</p>
          {sublabel && <p className="mt-1 text-xs text-charcoal-500">{sublabel}</p>}
        </div>
        <div
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg',
            accentStyles[accent]
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};
