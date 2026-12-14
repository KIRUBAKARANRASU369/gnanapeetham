import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { cmsService } from '@/services/cmsService';
import type { TestimonialItem } from '@/types';

interface TestimonialsManagerProps {
  testimonials: TestimonialItem[];
  onNotify: (message: string) => void;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read selected image'));
    reader.readAsDataURL(file);
  });
}

export const TestimonialsManager: React.FC<TestimonialsManagerProps> = ({
  testimonials,
  onNotify,
}) => {
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [studentGrade, setStudentGrade] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [content, setContent] = useState('');
  const [isVerified, setIsVerified] = useState(true);
  const [isPublished, setIsPublished] = useState(true);

  const resetForm = () => {
    setEditingId(null);
    setAuthorName('');
    setStudentGrade('');
    setPhotoUrl('');
    setRating(5);
    setContent('');
    setIsVerified(true);
    setIsPublished(true);
  };

  const invalidateHome = () => {
    queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
  };

  const addMutation = useMutation({
    mutationFn: cmsService.addTestimonial,
    onSuccess: () => {
      invalidateHome();
      resetForm();
      onNotify('Parent testimonial added.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      patch,
    }: {
      id: string;
      patch: Partial<Omit<TestimonialItem, 'id'>>;
    }) => cmsService.updateTestimonial(id, patch),
    onSuccess: () => {
      invalidateHome();
      resetForm();
      onNotify('Parent testimonial updated.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: cmsService.deleteTestimonial,
    onSuccess: (_, deletedId) => {
      invalidateHome();
      if (editingId === deletedId) resetForm();
      onNotify('Testimonial removed.');
    },
  });

  const handleStartEdit = (t: TestimonialItem) => {
    setEditingId(t.id);
    setAuthorName(t.authorName);
    setStudentGrade(t.studentGrade ?? t.relation ?? '');
    setPhotoUrl(t.photoUrl ?? '');
    setRating(t.rating ?? 5);
    setContent(t.content);
    setIsVerified(t.isVerified);
    setIsPublished(t.isPublished);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;

    const cleanGrade = studentGrade.trim();
    const relationLabel = cleanGrade
      ? cleanGrade.toLowerCase().includes('parent')
        ? cleanGrade
        : `Parent of ${cleanGrade} student`
      : 'Parent';

    const payload: Omit<TestimonialItem, 'id'> = {
      authorName: authorName.trim(),
      relation: relationLabel,
      studentGrade: cleanGrade || undefined,
      photoUrl: photoUrl.trim() || undefined,
      rating,
      content: content.trim(),
      isVerified,
      isPublished,
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, patch: payload });
    } else {
      addMutation.mutate(payload);
    }
  };

  const isBusy =
    addMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  return (
    <div className="card-academic space-y-4 p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg font-semibold text-navy">
          Parent Testimonials ({testimonials.length})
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

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="input-academic"
          placeholder="Parent Name (e.g., Mrs. S. Lakshmi)"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          required
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            className="input-academic"
            placeholder="Student Grade (e.g., Grade 4)"
            value={studentGrade}
            onChange={(e) => setStudentGrade(e.target.value)}
          />
          <select
            className="input-academic"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            aria-label="Star rating"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input
            className="input-academic flex-1"
            placeholder="Parent photo URL (optional)"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
          <label className="btn-outline-navy cursor-pointer px-3 py-2 text-xs">
            <Upload className="h-3.5 w-3.5" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const dataUrl = await readFileAsDataUrl(file);
                setPhotoUrl(dataUrl);
                e.target.value = '';
              }}
            />
          </label>
        </div>

        <textarea
          rows={2}
          className="input-academic"
          placeholder="Parent testimonial quote..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-navy">
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={isVerified}
              onChange={(e) => setIsVerified(e.target.checked)}
            />
            Approved
          </label>
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Published
          </label>
        </div>

        <button
          type="submit"
          disabled={isBusy || !authorName.trim() || !content.trim()}
          className="btn-primary w-full"
        >
          {editingId ? <CheckCircle2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editingId ? 'Save Testimonial' : 'Add Testimonial'}
        </button>
      </form>

      <div className="space-y-2 border-t border-navy/10 pt-3">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className={`rounded-lg border p-3 text-xs ${
              editingId === t.id
                ? 'border-gold bg-gold-50/40'
                : 'border-navy/10 bg-ivory'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-navy">{t.authorName}</p>
                <p className="text-[11px] text-charcoal-400">
                  {t.studentGrade || t.relation} ·{' '}
                  <span className="inline-flex items-center gap-0.5 text-gold-700">
                    {t.rating ?? 5}
                    <Star className="h-3 w-3 fill-gold text-gold" />
                  </span>
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() =>
                    updateMutation.mutate({
                      id: t.id,
                      patch: { isVerified: !t.isVerified },
                    })
                  }
                  title={t.isVerified ? 'Revoke approval' : 'Approve testimonial'}
                  className={`rounded p-1 ${
                    t.isVerified
                      ? 'bg-forest-50 text-forest'
                      : 'bg-white text-charcoal-400 hover:text-navy'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() =>
                    updateMutation.mutate({
                      id: t.id,
                      patch: { isPublished: !t.isPublished },
                    })
                  }
                  title={t.isPublished ? 'Unpublish' : 'Publish to homepage'}
                  className={`rounded p-1 ${
                    t.isPublished
                      ? 'bg-gold-50 text-gold-700'
                      : 'bg-white text-charcoal-400 hover:text-navy'
                  }`}
                >
                  {t.isPublished ? (
                    <Eye className="h-3.5 w-3.5" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleStartEdit(t)}
                  title="Edit testimonial"
                  className="rounded bg-white p-1 text-navy hover:bg-gold-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => deleteMutation.mutate(t.id)}
                  title="Delete testimonial"
                  className="rounded bg-white p-1 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-1.5 line-clamp-2 text-[11px] italic text-charcoal-500">
              “{t.content}”
            </p>
            <div className="mt-1.5 flex gap-1.5 text-[10px] font-semibold">
              <span
                className={
                  t.isVerified ? 'text-forest' : 'text-charcoal-400'
                }
              >
                {t.isVerified ? 'Approved' : 'Pending Approval'}
              </span>
              <span className="text-charcoal-400">•</span>
              <span
                className={
                  t.isPublished ? 'text-gold-700' : 'text-charcoal-400'
                }
              >
                {t.isPublished ? 'Published' : 'Unpublished'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
