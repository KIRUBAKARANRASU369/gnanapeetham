import React from 'react';
import schoolLogo from '@/assets/school-logo.png';
import { cn } from '@/utils/cn';

interface SchoolEmblemProps {
  className?: string;
  onDark?: boolean;
}

export const SchoolEmblem: React.FC<SchoolEmblemProps> = ({ className, onDark = false }) => {
  return (
    <img
      src={schoolLogo}
      alt="Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) Emblem"
      className={cn(
        'h-12 w-12 object-contain',
        onDark && 'rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gold/40',
        className
      )}
    />
  );
};
