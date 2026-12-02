import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  CalendarClock,
  CheckCircle2,
  Eye,
  EyeOff,
  Link2,
  Megaphone,
  Pencil,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  ACTIVE_ANNOUNCEMENTS_QUERY_KEY,
  ADMIN_ANNOUNCEMENTS_QUERY_KEY,
  useAdminAnnouncements,
} from '@/hooks/usePublicContent';
import { cmsService } from '@/services/cmsService';
import type { AnnouncementItem, AnnouncementPayload, AnnouncementStatus } from '@/types';
import {
  getAnnouncementLifecycleState,
  isAnnouncementCurrentlyActive,
} from '@/utils/announcements';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

const getTodayDateString = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

interface AnnouncementTickerManagerProps {
  onNotify: (message: string) => void;
}

const LIFECYCLE_BADGE: Record<
  ReturnType<typeof getAnnouncementLifecycleState>,
  { label: string; className: string }
> = {
  live: {
    label: 'Live on Ticker',
    className: 'border border-forest/30 bg-forest-50 text-forest',
  },
  scheduled: {
    label: 'Scheduled',
    className: 'border border-gold/50 bg-gold-50 text-gold-700',
  },
  expired: {
    label: 'Expired',
    className: 'border border-red-200 bg-red-50 text-red-700',
  },
  inactive: {
    label: 'Deactivated',
    className: 'border border-charcoal-400/30 bg-charcoal-400/10 text-charcoal-500',
  },
  draft: {
    label: 'Draft',
    className: 'border border-navy/20 bg-navy-50 text-navy',
  },
};

export const AnnouncementTickerManager: React.FC<AnnouncementTickerManagerProps> = ({
  onNotify,
}) => {
  const queryClient = useQueryClient();
  const { data: announcements = [], isLoading } = useAdminAnnouncements();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [publishDate, setPublishDate] = useState(getTodayDateString());
  const [expiryDate, setExpiryDate] = useState('');
  const [status, setStatus] = useState<AnnouncementStatus>('published');
  const [isActive, setIsActive] = useState(true);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setLink('');
    setPublishDate(getTodayDateString());
    setExpiryDate('');
    setStatus('published');
    setIsActive(true);
  };

  const invalidateAnnouncementQueries = () => {
    queryClient.invalidateQueries({ queryKey: ADMIN_ANNOUNCEMENTS_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: ACTIVE_ANNOUNCEMENTS_QUERY_KEY });
  };

  const createMutation = useMutation({
    mutationFn: cmsService.createAnnouncement,
    onSuccess: () => {
      invalidateAnnouncementQueries();
      resetForm();
      onNotify('Ticker announcement created.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<AnnouncementPayload> }) =>
      cmsService.updateAnnouncement(id, patch),
    onSuccess: () => {
      invalidateAnnouncementQueries();
      resetForm();
      onNotify('Ticker announcement updated.');
    },
  });

  const toggleActiveMutation = useMutation({
    mutationFn: cmsService.toggleAnnouncementActive,
    onSuccess: (updated) => {
      invalidateAnnouncementQueries();
      onNotify(
        updated.is_active
          ? 'Announcement activated.'
          : 'Announcement deactivated and hidden from public ticker.'
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: cmsService.deleteAnnouncement,
    onSuccess: (_, deletedId) => {
      invalidateAnnouncementQueries();
      if (editingId === deletedId) {
        resetForm();
      }
      onNotify('Announcement deleted.');
    },
  });

  const handleStartEdit = (item: AnnouncementItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description ?? '');
    setLink(item.link ?? '');
    setPublishDate(item.publish_date ? item.publish_date.slice(0, 10) : getTodayDateString());
    setExpiryDate(item.expiry_date ? item.expiry_date.slice(0, 10) : '');
    setStatus(item.status);
    setIsActive(item.is_active);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload: AnnouncementPayload = {
      title: title.trim(),
      description: description.trim(),
      link: link.trim() || undefined,
      publish_date: publishDate || getTodayDateString(),
      expiry_date: expiryDate ? expiryDate : null,
      status,
      is_active: isActive,
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, patch: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const handlePublishNow = (item: AnnouncementItem) => {
    const today = getTodayDateString();
    const needsDateReset = item.publish_date > today;
    updateMutation.mutate({
      id: item.id,
      patch: {
        status: 'published',
        is_active: true,
        ...(needsDateReset ? { publish_date: today } : {}),
      },
    });
  };

  const liveCount = announcements.filter((a) => isAnnouncementCurrentlyActive(a)).length;
  const isBusy =
    createMutation.isPending ||
    updateMutation.isPending ||
    toggleActiveMutation.isPending ||
    deleteMutation.isPending;

  if (isLoading) {
    return <LoadingSpinner label="Loading ticker announcements..." />;
  }

  return (
    <div className="space-y-6">
      {/* Live Visibility Status Banner */}
      <div className="card-academic flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-gold bg-ivory/70 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-navy">
              Public Announcement Ticker Status
            </h3>
            <p className="text-xs text-charcoal-500">
              The scrolling ticker on the public website is displayed only when at least one
              published, active announcement falls within its publish and expiry dates.
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading text-xs font-semibold ${
            liveCount > 0
              ? 'border border-forest/30 bg-forest-50 text-forest'
              : 'border border-charcoal-400/30 bg-white text-charcoal-500'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {liveCount > 0
            ? `Ticker Visible (${liveCount} Active)`
            : 'Ticker Hidden (0 Active Announcements)'}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Create / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="card-academic space-y-4 p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-navy">
              {editingId ? 'Edit Ticker Announcement' : 'Create Ticker Announcement'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-charcoal-500 hover:bg-ivory"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>

          <div>
            <label className="label-academic" htmlFor="ticker-title">
              Title *
            </label>
            <input
              id="ticker-title"
              className="input-academic"
              placeholder="e.g. Admissions Open for 2027–28"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label-academic" htmlFor="ticker-description">
              Description
            </label>
            <textarea
              id="ticker-description"
              rows={2}
              className="input-academic"
              placeholder="Concise message shown beside the title..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="label-academic" htmlFor="ticker-link">
              Optional Link
            </label>
            <input
              id="ticker-link"
              className="input-academic"
              placeholder="/admissions or https://..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="label-academic" htmlFor="ticker-publish-date">
                Publish Date *
              </label>
              <input
                id="ticker-publish-date"
                type="date"
                className="input-academic"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label-academic" htmlFor="ticker-expiry-date">
                Expiry Date (Optional)
              </label>
              <input
                id="ticker-expiry-date"
                type="date"
                className="input-academic"
                value={expiryDate}
                min={publishDate || undefined}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="label-academic" htmlFor="ticker-status">
                Status
              </label>
              <select
                id="ticker-status"
                className="input-academic"
                value={status}
                onChange={(e) => setStatus(e.target.value as AnnouncementStatus)}
              >
                <option value="published">Published</option>
                <option value="scheduled">Scheduled (Future)</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
                Active (Eligible for ticker)
              </label>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-charcoal-400">
            Tip: To schedule an announcement to go live automatically on a future date, select{' '}
            <strong>Published</strong> and set a future <strong>Publish Date</strong>, or save it
            as <strong>Scheduled</strong> until ready.
          </p>

          <button
            type="submit"
            disabled={isBusy || !title.trim()}
            className="btn-primary w-full"
          >
            {editingId ? <CheckCircle2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Save Announcement Changes' : 'Create Announcement'}
          </button>
        </form>

        {/* Announcements List */}
        <div className="card-academic space-y-4 p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-navy">
              All Announcements ({announcements.length})
            </h3>
          </div>

          {announcements.length === 0 ? (
            <div className="rounded-lg border border-dashed border-navy/20 bg-ivory/60 p-8 text-center text-sm text-charcoal-500">
              No announcements created yet. The public ticker is currently hidden.
            </div>
          ) : (
            <div className="space-y-3">
              {announcements.map((item) => {
                const lifecycle = getAnnouncementLifecycleState(item);
                const badge = LIFECYCLE_BADGE[lifecycle];

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 transition ${
                      editingId === item.id
                        ? 'border-gold bg-gold-50/40'
                        : 'border-navy/10 bg-ivory/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-heading text-[11px] font-semibold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-charcoal-400">
                            <CalendarClock className="h-3 w-3" />
                            Publish: {item.publish_date.slice(0, 10)}
                            {item.expiry_date
                              ? ` · Expires: ${item.expiry_date.slice(0, 10)}`
                              : ' · No expiry'}
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-base font-semibold text-navy">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-charcoal-500">
                            {item.description}
                          </p>
                        )}
                        {item.link && (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-gold-700">
                            <Link2 className="h-3 w-3" />
                            {item.link}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {item.status !== 'published' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handlePublishNow(item)}
                            title="Publish immediately"
                            className="inline-flex items-center gap-1 rounded-md border border-forest/30 bg-forest-50 px-2.5 py-1.5 font-heading text-[11px] font-semibold text-forest hover:bg-forest hover:text-white"
                          >
                            <Send className="h-3 w-3" />
                            Publish
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => toggleActiveMutation.mutate(item.id)}
                          title={
                            item.is_active
                              ? 'Deactivate announcement'
                              : 'Activate announcement'
                          }
                          aria-label={
                            item.is_active
                              ? 'Deactivate announcement'
                              : 'Activate announcement'
                          }
                          className={`rounded-md border px-2 py-1.5 text-xs font-medium transition ${
                            item.is_active
                              ? 'border-navy/15 bg-white text-navy hover:bg-navy hover:text-white'
                              : 'border-charcoal-400/20 bg-white text-charcoal-400 hover:text-navy'
                          }`}
                        >
                          {item.is_active ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleStartEdit(item)}
                          title="Edit announcement"
                          aria-label="Edit announcement"
                          className="rounded-md border border-navy/15 bg-white p-1.5 text-navy hover:bg-gold-50"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => deleteMutation.mutate(item.id)}
                          title="Delete announcement"
                          aria-label="Delete announcement"
                          className="rounded-md border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
