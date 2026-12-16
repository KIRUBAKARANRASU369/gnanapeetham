import React from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Compass,
  FlaskConical,
  HeartHandshake,
  Languages,
  Music,
  Palette,
  Puzzle,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import type { CmsIconKey } from '@/types';

export const CMS_ICON_OPTIONS: { value: CmsIconKey; label: string }[] = [
  { value: 'puzzle', label: 'Puzzle (Play / Discovery)' },
  { value: 'book-open', label: 'Book (Literacy / Reading)' },
  { value: 'calculator', label: 'Calculator (Mathematics)' },
  { value: 'palette', label: 'Palette (Arts & Crafts)' },
  { value: 'heart-handshake', label: 'Heart Handshake (Values & Seva)' },
  { value: 'languages', label: 'Languages (Multilingual)' },
  { value: 'compass', label: 'Compass (Exploration)' },
  { value: 'sparkles', label: 'Sparkles (Culture & Yoga)' },
  { value: 'users', label: 'Users (Clubs & Responsibility)' },
  { value: 'flask-conical', label: 'Science Flask (Laboratory)' },
  { value: 'trophy', label: 'Trophy (Sports & Athletics)' },
  { value: 'sun', label: 'Sun (Yoga & Meditation)' },
  { value: 'music', label: 'Music (Cultural Arts)' },
  { value: 'award', label: 'Award (Competitions)' },
];

export function renderCmsIcon(iconKey: CmsIconKey, className = 'h-4 w-4'): React.ReactNode {
  switch (iconKey) {
    case 'puzzle':
      return <Puzzle className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'heart-handshake':
      return <HeartHandshake className={className} />;
    case 'languages':
      return <Languages className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'flask-conical':
      return <FlaskConical className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'award':
      return <Award className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
