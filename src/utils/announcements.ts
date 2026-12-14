import type { AnnouncementItem } from '@/types';

const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Parse a publish or expiry date string cleanly in local time when given as YYYY-MM-DD,
 * or exact instant when given as an ISO datetime string.
 */
export function parseAnnouncementDate(value: string, boundary: 'start' | 'end'): Date | null {
  if (!value) return null;
  if (DATE_ONLY_PATTERN.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    if (boundary === 'start') {
      return new Date(year, month - 1, day, 0, 0, 0, 0);
    }
    return new Date(year, month - 1, day, 23, 59, 59, 999);
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Returns true if the announcement should currently appear in the public ticker:
 * - status === 'published'
 * - is_active === true
 * - current time is on or after publish_date
 * - expiry_date is unset or current time is on or before expiry_date
 */
export function isAnnouncementCurrentlyActive(
  item: AnnouncementItem,
  now: Date = new Date()
): boolean {
  if (item.status !== 'published' || !item.is_active) {
    return false;
  }

  const publishAt = parseAnnouncementDate(item.publish_date, 'start');
  if (!publishAt || now < publishAt) {
    return false;
  }

  if (item.expiry_date) {
    const expiryAt = parseAnnouncementDate(item.expiry_date, 'end');
    if (expiryAt && now > expiryAt) {
      return false;
    }
  }

  return true;
}

export type AnnouncementLifecycleState =
  | 'live'
  | 'scheduled'
  | 'expired'
  | 'inactive'
  | 'draft';

export function getAnnouncementLifecycleState(
  item: AnnouncementItem,
  now: Date = new Date()
): AnnouncementLifecycleState {
  if (item.status === 'draft') return 'draft';

  if (item.expiry_date) {
    const expiryAt = parseAnnouncementDate(item.expiry_date, 'end');
    if (expiryAt && now > expiryAt) {
      return 'expired';
    }
  }

  if (!item.is_active) return 'inactive';

  const publishAt = parseAnnouncementDate(item.publish_date, 'start');
  if (item.status === 'scheduled' || (publishAt && now < publishAt)) {
    return 'scheduled';
  }

  return 'live';
}
