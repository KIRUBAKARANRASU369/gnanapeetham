import React, { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, Send, Star, Upload } from 'lucide-react';
import { publicService } from '@/services/publicService';

interface ParentFeedbackFormProps {
  defaultName?: string;
  defaultGrade?: string;
  parentId?: string;
  onSuccess?: () => void;
}

const GRADE_OPTIONS = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read selected photo'));
    reader.readAsDataURL(file);
  });
}

export const ParentFeedbackForm: React.FC<ParentFeedbackFormProps> = ({
  defaultName = '',
  defaultGrade = 'Grade 1',
  parentId,
  onSuccess,
}) => {
  const queryClient = useQueryClient();
  const [authorName, setAuthorName] = useState(defaultName);
  const [studentGrade, setStudentGrade] = useState(defaultGrade || 'Grade 1');
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [photoUrl, setPhotoUrl] = useState('');
  const [content, setContent] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (defaultName && !authorName) setAuthorName(defaultName);
  }, [defaultName, authorName]);

  useEffect(() => {
    if (defaultGrade) setStudentGrade(defaultGrade);
  }, [defaultGrade]);

  const feedbackMutation = useMutation({
    mutationFn: publicService.submitParentFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      setContent('');
      setPhotoUrl('');
      setRating(5);
      setSubmittedNotice(true);
      onSuccess?.();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;
    setSubmittedNotice(false);
    feedbackMutation.mutate({
      authorName: authorName.trim(),
      studentGrade: studentGrade.trim() || 'Grade 1',
      rating,
      content: content.trim(),
      photoUrl: photoUrl.trim() || undefined,
      submittedByParentId: parentId,
    });
  };

  const activeStar = hoveredRating || rating;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submittedNotice && (
        <div className="flex items-start gap-2.5 rounded-xl border border-forest/30 bg-forest-50 p-3.5 text-xs font-medium text-forest sm:text-sm">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Thank you! Your parent feedback has been submitted for review and approval by the
            School Administration before appearing on the website.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-academic" htmlFor="fb-parent-name">
            Parent Name *
          </label>
          <input
            id="fb-parent-name"
            className="input-academic"
            placeholder="e.g., Mrs. S. Lakshmi"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="label-academic" htmlFor="fb-student-grade">
            Student Grade *
          </label>
          <select
            id="fb-student-grade"
            className="input-academic"
            value={GRADE_OPTIONS.includes(studentGrade) ? studentGrade : 'custom'}
            onChange={(e) => {
              if (e.target.value !== 'custom') setStudentGrade(e.target.value);
            }}
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
            {!GRADE_OPTIONS.includes(studentGrade) && (
              <option value="custom">{studentGrade}</option>
            )}
          </select>
        </div>
      </div>

      <div>
        <span className="label-academic">Overall Experience Rating *</span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((starIdx) => (
            <button
              key={starIdx}
              type="button"
              onMouseEnter={() => setHoveredRating(starIdx)}
              onMouseLeave={() => setHoveredRating(0)}
              onClick={() => setRating(starIdx)}
              aria-label={`Rate ${starIdx} out of 5 stars`}
              className="rounded p-1 transition hover:scale-110"
            >
              <Star
                className={`h-6 w-6 ${
                  starIdx <= activeStar
                    ? 'fill-gold text-gold'
                    : 'fill-navy/10 text-navy/25'
                }`}
              />
            </button>
          ))}
          <span className="ml-2 text-xs font-semibold text-navy">{rating} / 5</span>
        </div>
      </div>

      <div>
        <label className="label-academic" htmlFor="fb-photo">
          Profile Photo (Optional)
        </label>
        <div className="flex items-center gap-2">
          <input
            id="fb-photo"
            className="input-academic flex-1"
            placeholder="Paste image URL or upload photo"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
          <label className="btn-outline-navy cursor-pointer px-3 py-2 text-xs">
            <Upload className="h-3.5 w-3.5" />
            <span>Upload</span>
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
      </div>

      <div>
        <label className="label-academic" htmlFor="fb-content">
          Your Feedback *
        </label>
        <textarea
          id="fb-content"
          rows={4}
          className="input-academic"
          placeholder="Share your experience with the teachers, learning environment, and your child's growth..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        disabled={feedbackMutation.isPending || !authorName.trim() || !content.trim()}
        className="btn-primary w-full"
      >
        <Send className="h-4 w-4" />
        {feedbackMutation.isPending ? 'Submitting Feedback...' : 'Submit Parent Feedback'}
      </button>
    </form>
  );
};
