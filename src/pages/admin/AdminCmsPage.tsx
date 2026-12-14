import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, ExternalLink, Eye, EyeOff, Plus, Trash2, Upload } from 'lucide-react';
import {
  useCirculars,
  useEvents,
  useFacilities,
  useGallery,
  useHomeContent,
  useNews,
} from '@/hooks/usePublicContent';
import { cmsService } from '@/services/cmsService';
import { portalService } from '@/services/portalService';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { AnnouncementTickerManager } from '@/components/admin/AnnouncementTickerManager';
import { TestimonialsManager } from '@/components/admin/TestimonialsManager';
import { formatDate } from '@/utils/formatters';

interface AdminCmsPageProps {
  defaultTab: 'home' | 'announcements' | 'gallery' | 'news-events' | 'circulars';
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read selected file'));
    reader.readAsDataURL(file);
  });
}

export const AdminCmsPage: React.FC<AdminCmsPageProps> = ({ defaultTab }) => {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<
    'home' | 'announcements' | 'news-events' | 'gallery' | 'circulars' | 'trust'
  >(defaultTab);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    setTab(defaultTab);
  }, [defaultTab]);

  const { data: cms, isLoading } = useHomeContent();
  const { data: facilities = [] } = useFacilities(true);
  const { data: newsRes } = useNews({ pageSize: 50, includeDrafts: true });
  const { data: eventsRes } = useEvents({ pageSize: 50, includeDrafts: true });
  const { data: circulars = [] } = useCirculars();
  const { data: gallery } = useGallery();

  // Homepage & School Info controlled state
  const [heroBadge, setHeroBadge] = useState('');
  const [heroHeading, setHeroHeading] = useState('');
  const [heroSubheading, setHeroSubheading] = useState('');
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [heroSlides, setHeroSlides] = useState<string[]>([]);
  const [newSlideUrl, setNewSlideUrl] = useState('');
  const [welcomeTitle, setWelcomeTitle] = useState('');
  const [aboutSummary, setAboutSummary] = useState('');
  const [visionText, setVisionText] = useState('');
  const [principalName, setPrincipalName] = useState('');
  const [principalQuote, setPrincipalQuote] = useState('');
  const [admissionNote, setAdmissionNote] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [cityStatePin, setCityStatePin] = useState('');
  const [phonePrimary, setPhonePrimary] = useState('');
  const [phoneAdmissions, setPhoneAdmissions] = useState('');
  const [emailGeneral, setEmailGeneral] = useState('');
  const [officeHours, setOfficeHours] = useState('');
  const [socialInstagram, setSocialInstagram] = useState('');
  const [socialFacebook, setSocialFacebook] = useState('');
  const [socialX, setSocialX] = useState('');
  const [socialLinkedIn, setSocialLinkedIn] = useState('');
  const [socialYouTube, setSocialYouTube] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDesc, setSeoDesc] = useState('');

  useEffect(() => {
    if (!cms) return;
    setHeroBadge(cms.hero.badgeText);
    setHeroHeading(cms.hero.heading);
    setHeroSubheading(cms.hero.subheading);
    setHeroImageUrl(cms.hero.imageUrl);
    setHeroSlides(
      cms.hero.slides && cms.hero.slides.length > 0 ? cms.hero.slides : [cms.hero.imageUrl]
    );
    setWelcomeTitle(cms.welcomeTitle);
    setAboutSummary(cms.aboutSummary);
    setVisionText(cms.vision);
    setPrincipalName(cms.principalMessage.name);
    setPrincipalQuote(cms.principalMessage.quote);
    setAdmissionNote(cms.admissionBannerNote);
    setAddressLine1(cms.contact.addressLine1);
    setAddressLine2(cms.contact.addressLine2);
    setCityStatePin(cms.contact.cityStatePin);
    setPhonePrimary(cms.contact.phonePrimary);
    setPhoneAdmissions(cms.contact.phoneAdmissions);
    setEmailGeneral(cms.contact.emailGeneral);
    setOfficeHours(cms.contact.officeHours);
    setSocialInstagram(cms.contact.socialLinks?.instagram ?? '');
    setSocialFacebook(cms.contact.socialLinks?.facebook ?? '');
    setSocialX(cms.contact.socialLinks?.x ?? '');
    setSocialLinkedIn(cms.contact.socialLinks?.linkedin ?? '');
    setSocialYouTube(cms.contact.socialLinks?.youtube ?? '');
    setSeoTitle(cms.seo[0]?.title ?? '');
    setSeoDesc(cms.seo[0]?.description ?? '');
  }, [cms]);

  // News form state
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<'Announcement' | 'Notice' | 'Academic' | 'Campus'>('Announcement');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsPinned, setNewsPinned] = useState(false);

  // Event form state
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('2027-01-15');
  const [eventTime, setEventTime] = useState('09:00 AM – 12:00 PM');
  const [eventVenue, setEventVenue] = useState('School Auditorium');
  const [eventCategory, setEventCategory] = useState<'Cultural' | 'Academic' | 'Sports' | 'Spiritual' | 'Community'>('Cultural');
  const [eventSummary, setEventSummary] = useState('');

  // Circular form state
  const [cirRef, setCirRef] = useState('SRKM/CIR/2026-27/015');
  const [cirTitle, setCirTitle] = useState('');
  const [cirAudience, setCirAudience] = useState<'All' | 'Parents' | 'Students' | 'Staff'>('Parents');
  const [cirSummary, setCirSummary] = useState('');

  // Gallery form state
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumCategory, setAlbumCategory] = useState('Campus');
  const [albumDescription, setAlbumDescription] = useState('');
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoAlbumId, setPhotoAlbumId] = useState('alb-campus');
  const [photoCategory, setPhotoCategory] = useState('Campus');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState('Campus');
  const [videoDuration, setVideoDuration] = useState('03:00');
  const [videoUrl, setVideoUrl] = useState('');

  // Achievements, Testimonials, Documents state
  const [achTitle, setAchTitle] = useState('');
  const [achCategory, setAchCategory] = useState('Academic');
  const [achYear, setAchYear] = useState('2026');
  const [achDesc, setAchDesc] = useState('');

  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('Academic');

  const notify = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 4000);
  };

  const updateHomeMutation = useMutation({
    mutationFn: cmsService.updateHomeContent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      notify('Website CMS changes published and live on the public website.');
    },
  });

  const createNewsMutation = useMutation({
    mutationFn: cmsService.createNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'news'] });
      setNewsTitle('');
      setNewsSummary('');
      setNewsContent('');
      setNewsPinned(false);
      notify('Announcement published.');
    },
  });

  const toggleNewsMutation = useMutation({
    mutationFn: cmsService.toggleNewsPublish,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'news'] });
      notify('Announcement visibility updated.');
    },
  });

  const deleteNewsMutation = useMutation({
    mutationFn: cmsService.deleteNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'news'] });
      notify('Announcement removed.');
    },
  });

  const createEventMutation = useMutation({
    mutationFn: cmsService.createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'events'] });
      setEventTitle('');
      setEventSummary('');
      notify('School event published.');
    },
  });

  const deleteEventMutation = useMutation({
    mutationFn: cmsService.deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'events'] });
      notify('Event removed.');
    },
  });

  const createCircularMutation = useMutation({
    mutationFn: portalService.createCircular,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'circulars'] });
      queryClient.invalidateQueries({ queryKey: ['portal', 'notifications'] });
      setCirTitle('');
      setCirSummary('');
      notify('Official circular published & notification dispatched.');
    },
  });

  const deleteCircularMutation = useMutation({
    mutationFn: cmsService.deleteCircular,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'circulars'] });
      notify('Circular deleted.');
    },
  });

  const createAlbumMutation = useMutation({
    mutationFn: cmsService.createAlbum,
    onSuccess: (alb) => {
      queryClient.invalidateQueries({ queryKey: ['public', 'gallery'] });
      setAlbumTitle('');
      setAlbumDescription('');
      setPhotoAlbumId(alb.id);
      notify(`Album "${alb.title}" created.`);
    },
  });

  const addPhotoMutation = useMutation({
    mutationFn: cmsService.addPhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'gallery'] });
      setPhotoTitle('');
      setPhotoUrl('');
      setPhotoCaption('');
      notify('Photo published to gallery.');
    },
  });

  const deletePhotoMutation = useMutation({
    mutationFn: cmsService.deletePhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'gallery'] });
      notify('Photo removed from gallery.');
    },
  });

  const addVideoMutation = useMutation({
    mutationFn: cmsService.addVideo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'gallery'] });
      setVideoTitle('');
      setVideoUrl('');
      notify('Video published to gallery.');
    },
  });

  const deleteVideoMutation = useMutation({
    mutationFn: cmsService.deleteVideo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'gallery'] });
      notify('Video removed from gallery.');
    },
  });

  const addAchievementMutation = useMutation({
    mutationFn: cmsService.addAchievement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      setAchTitle('');
      setAchDesc('');
      notify('Verified achievement published.');
    },
  });

  const deleteAchievementMutation = useMutation({
    mutationFn: cmsService.deleteAchievement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      notify('Achievement removed.');
    },
  });

  const addDocumentMutation = useMutation({
    mutationFn: cmsService.addApprovedDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      setDocTitle('');
      notify('Approved document published.');
    },
  });

  const deleteDocumentMutation = useMutation({
    mutationFn: cmsService.deleteApprovedDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      notify('Document removed.');
    },
  });

  const toggleFacilityMutation = useMutation({
    mutationFn: cmsService.toggleFacilityAvailability,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'facilities'] });
      notify('Facility availability updated on public site.');
    },
  });

  if (isLoading || !cms) {
    return <LoadingSpinner label="Loading Website CMS..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">
            Website CMS & Content Manager
          </h2>
          <p className="mt-1 text-sm text-charcoal-500">
            Changes published here immediately update the public school website, galleries,
            circulars, and portal notifications.
          </p>
        </div>
        <Link to="/" className="btn-outline-navy py-2 text-xs">
          <ExternalLink className="h-3.5 w-3.5" />
          Preview Public Website
        </Link>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-lg border border-forest/30 bg-forest-50 px-4 py-3 text-sm font-medium text-forest">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-navy/10 pb-3">
        {(
          [
            { id: 'home', label: 'Homepage, Banners & School Info' },
            { id: 'announcements', label: 'Ticker Announcements' },
            { id: 'news-events', label: 'News & Events' },
            { id: 'circulars', label: 'Circulars' },
            { id: 'gallery', label: 'Photo & Video Gallery' },
            { id: 'trust', label: 'Achievements, Testimonials, Facilities & SEO' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-md px-3.5 py-2 font-heading text-xs font-semibold transition ${
              tab === item.id ? 'bg-navy text-white' : 'bg-white text-navy hover:bg-gold-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Homepage, Banners & School Info */}
      {tab === 'home' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="card-academic space-y-5 p-6 lg:col-span-7">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Hero Banner, Welcome & Principal’s Desk
            </h3>
            <div>
              <label className="label-academic">Hero Badge Text</label>
              <input
                className="input-academic"
                value={heroBadge}
                onChange={(e) => setHeroBadge(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Hero Heading</label>
              <input
                className="input-academic"
                value={heroHeading}
                onChange={(e) => setHeroHeading(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Hero Subheading</label>
              <textarea
                rows={2}
                className="input-academic"
                value={heroSubheading}
                onChange={(e) => setHeroSubheading(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">
                Hero Background Slideshow Images ({heroSlides.length})
              </label>
              <div className="mb-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {heroSlides.map((slideUrl, idx) => (
                  <div
                    key={`${slideUrl}-${idx}`}
                    className="group relative overflow-hidden rounded-lg border border-navy/15 bg-ivory"
                  >
                    <img
                      src={slideUrl}
                      alt={`Hero slide ${idx + 1}`}
                      className="h-20 w-full object-cover"
                    />
                    {heroSlides.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setHeroSlides((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove slide ${idx + 1}`}
                        className="absolute right-1.5 top-1.5 rounded-full bg-navy/85 p-1 text-white opacity-90 hover:bg-red-700"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                    <span className="block px-2 py-1 text-[10px] font-semibold text-navy">
                      Slide {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  className="input-academic flex-1"
                  placeholder="Paste slide image URL..."
                  value={newSlideUrl}
                  onChange={(e) => setNewSlideUrl(e.target.value)}
                />
                <button
                  type="button"
                  disabled={!newSlideUrl.trim()}
                  onClick={() => {
                    setHeroSlides((prev) => [...prev, newSlideUrl.trim()]);
                    setNewSlideUrl('');
                  }}
                  className="btn-outline-navy py-2 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add URL
                </button>
                <label className="btn-outline-navy cursor-pointer py-2 text-xs">
                  <Upload className="h-3.5 w-3.5" />
                  Upload Slide
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const dataUrl = await readFileAsDataUrl(file);
                        setHeroSlides((prev) => [...prev, dataUrl]);
                      }
                    }}
                  />
                </label>
              </div>
            </div>
            <div>
              <label className="label-academic">Welcome Section Heading</label>
              <input
                className="input-academic"
                value={welcomeTitle}
                onChange={(e) => setWelcomeTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">About Summary</label>
              <textarea
                rows={3}
                className="input-academic"
                value={aboutSummary}
                onChange={(e) => setAboutSummary(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Vision Statement</label>
              <textarea
                rows={2}
                className="input-academic"
                value={visionText}
                onChange={(e) => setVisionText(e.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-academic">Principal Name</label>
                <input
                  className="input-academic"
                  value={principalName}
                  onChange={(e) => setPrincipalName(e.target.value)}
                />
              </div>
              <div>
                <label className="label-academic">Principal Quote</label>
                <input
                  className="input-academic"
                  value={principalQuote}
                  onChange={(e) => setPrincipalQuote(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="card-academic space-y-5 p-6 lg:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Admissions Notice & Contact Details
            </h3>
            <div>
              <label className="label-academic">Admissions Information Banner Note</label>
              <textarea
                rows={3}
                className="input-academic"
                value={admissionNote}
                onChange={(e) => setAdmissionNote(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Campus Address Line 1</label>
              <input
                className="input-academic"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Campus Address Line 2</label>
              <input
                className="input-academic"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">City, State & PIN</label>
              <input
                className="input-academic"
                value={cityStatePin}
                onChange={(e) => setCityStatePin(e.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-academic">Primary Phone</label>
                <input
                  className="input-academic"
                  value={phonePrimary}
                  onChange={(e) => setPhonePrimary(e.target.value)}
                />
              </div>
              <div>
                <label className="label-academic">Admissions Phone</label>
                <input
                  className="input-academic"
                  value={phoneAdmissions}
                  onChange={(e) => setPhoneAdmissions(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="label-academic">General Email</label>
              <input
                className="input-academic"
                value={emailGeneral}
                onChange={(e) => setEmailGeneral(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Office Hours</label>
              <input
                className="input-academic"
                value={officeHours}
                onChange={(e) => setOfficeHours(e.target.value)}
              />
            </div>

            <div className="space-y-3 border-t border-navy/10 pt-4">
              <p className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Social Media Links
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label-academic">Instagram URL</label>
                  <input
                    className="input-academic"
                    placeholder="https://www.instagram.com/..."
                    value={socialInstagram}
                    onChange={(e) => setSocialInstagram(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label-academic">Facebook URL</label>
                  <input
                    className="input-academic"
                    placeholder="https://www.facebook.com/..."
                    value={socialFacebook}
                    onChange={(e) => setSocialFacebook(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label-academic">X (Twitter) URL</label>
                  <input
                    className="input-academic"
                    placeholder="https://x.com/..."
                    value={socialX}
                    onChange={(e) => setSocialX(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label-academic">LinkedIn URL</label>
                  <input
                    className="input-academic"
                    placeholder="https://www.linkedin.com/..."
                    value={socialLinkedIn}
                    onChange={(e) => setSocialLinkedIn(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="label-academic">YouTube URL</label>
                <input
                  className="input-academic"
                  placeholder="https://www.youtube.com/..."
                  value={socialYouTube}
                  onChange={(e) => setSocialYouTube(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              disabled={updateHomeMutation.isPending}
              onClick={() =>
                updateHomeMutation.mutate({
                  hero: {
                    ...cms.hero,
                    badgeText: heroBadge,
                    heading: heroHeading,
                    subheading: heroSubheading,
                    imageUrl: heroSlides[0] || heroImageUrl,
                    slides: heroSlides,
                  },
                  welcomeTitle,
                  aboutSummary,
                  vision: visionText,
                  principalMessage: {
                    ...cms.principalMessage,
                    name: principalName,
                    quote: principalQuote,
                  },
                  admissionBannerNote: admissionNote,
                  contact: {
                    ...cms.contact,
                    addressLine1,
                    addressLine2,
                    cityStatePin,
                    phonePrimary,
                    phoneAdmissions,
                    emailGeneral,
                    officeHours,
                    socialLinks: {
                      instagram: socialInstagram.trim() || undefined,
                      facebook: socialFacebook.trim() || undefined,
                      x: socialX.trim() || undefined,
                      linkedin: socialLinkedIn.trim() || undefined,
                      youtube: socialYouTube.trim() || undefined,
                    },
                  },
                })
              }
              className="btn-primary w-full"
            >
              Publish Homepage & School Info
            </button>
          </div>
        </div>
      )}

      {/* Tab: Ticker Announcements */}
      {tab === 'announcements' && <AnnouncementTickerManager onNotify={notify} />}

      {/* Tab 2: News & Events */}
      {tab === 'news-events' && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card-academic space-y-4 p-6">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Announcements & Notices
            </h3>
            <input
              className="input-academic"
              placeholder="Announcement title"
              value={newsTitle}
              onChange={(e) => setNewsTitle(e.target.value)}
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                className="input-academic flex-1"
                value={newsCategory}
                onChange={(e) =>
                  setNewsCategory(
                    e.target.value as 'Announcement' | 'Notice' | 'Academic' | 'Campus'
                  )
                }
              >
                <option value="Announcement">Announcement</option>
                <option value="Notice">Notice</option>
                <option value="Academic">Academic</option>
                <option value="Campus">Campus</option>
              </select>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-navy">
                <input
                  type="checkbox"
                  checked={newsPinned}
                  onChange={(e) => setNewsPinned(e.target.checked)}
                />
                Pin Notice
              </label>
            </div>
            <input
              className="input-academic"
              placeholder="Short summary..."
              value={newsSummary}
              onChange={(e) => setNewsSummary(e.target.value)}
            />
            <textarea
              rows={3}
              className="input-academic"
              placeholder="Full announcement details..."
              value={newsContent}
              onChange={(e) => setNewsContent(e.target.value)}
            />
            <button
              type="button"
              disabled={!newsTitle.trim() || !newsSummary.trim()}
              onClick={() =>
                createNewsMutation.mutate({
                  title: newsTitle.trim(),
                  category: newsCategory,
                  summary: newsSummary.trim(),
                  content: (newsContent || newsSummary).trim(),
                  publishedAt: new Date().toISOString().slice(0, 10),
                  isPinned: newsPinned,
                  isPublished: true,
                })
              }
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
              Publish Announcement
            </button>

            <div className="space-y-2 border-t border-navy/10 pt-4">
              {(newsRes?.items ?? []).map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-ivory p-3 text-sm"
                >
                  <div>
                    <span className="badge-navy mr-2">{n.category}</span>
                    <span className="font-medium text-navy">{n.title}</span>
                    {!n.isPublished && (
                      <span className="ml-2 text-xs text-charcoal-400">(Hidden)</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleNewsMutation.mutate(n.id)}
                      title={n.isPublished ? 'Hide from public' : 'Publish to public'}
                      className="rounded p-1 text-navy hover:bg-white"
                    >
                      {n.isPublished ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNewsMutation.mutate(n.id)}
                      className="rounded p-1 text-red-600 hover:bg-white"
                      aria-label="Delete announcement"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-academic space-y-4 p-6">
            <h3 className="font-serif text-xl font-semibold text-navy">
              School Events & Celebrations
            </h3>
            <input
              className="input-academic"
              placeholder="Event title"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                className="input-academic"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
              <input
                className="input-academic"
                placeholder="Time (e.g., 09:00 AM)"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                className="input-academic"
                placeholder="Venue"
                value={eventVenue}
                onChange={(e) => setEventVenue(e.target.value)}
              />
              <select
                className="input-academic"
                value={eventCategory}
                onChange={(e) =>
                  setEventCategory(
                    e.target.value as 'Cultural' | 'Academic' | 'Sports' | 'Spiritual' | 'Community'
                  )
                }
              >
                <option value="Cultural">Cultural</option>
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Spiritual">Spiritual</option>
                <option value="Community">Community</option>
              </select>
            </div>
            <textarea
              rows={2}
              className="input-academic"
              placeholder="Event summary..."
              value={eventSummary}
              onChange={(e) => setEventSummary(e.target.value)}
            />
            <button
              type="button"
              disabled={!eventTitle.trim()}
              onClick={() =>
                createEventMutation.mutate({
                  title: eventTitle.trim(),
                  date: eventDate,
                  time: eventTime,
                  venue: eventVenue,
                  category: eventCategory,
                  summary: eventSummary.trim() || 'Official school event.',
                  description: eventSummary.trim() || 'Details issued by the School Office.',
                  isPublished: true,
                })
              }
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
              Publish Event
            </button>

            <div className="space-y-2 border-t border-navy/10 pt-4">
              {(eventsRes?.items ?? []).map((evt) => (
                <div
                  key={evt.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-ivory p-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-navy">{evt.title}</p>
                    <p className="text-xs text-charcoal-400">
                      {formatDate(evt.date)} • {evt.venue}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteEventMutation.mutate(evt.id)}
                    className="rounded p-1 text-red-600 hover:bg-white"
                    aria-label="Delete event"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Circulars */}
      {tab === 'circulars' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="card-academic space-y-4 p-6 lg:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-navy">Issue New Circular</h3>
            <div>
              <label className="label-academic">Reference Number</label>
              <input
                className="input-academic"
                value={cirRef}
                onChange={(e) => setCirRef(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Circular Title</label>
              <input
                className="input-academic"
                placeholder="e.g., Republic Day Assembly Schedule"
                value={cirTitle}
                onChange={(e) => setCirTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Target Audience</label>
              <select
                className="input-academic"
                value={cirAudience}
                onChange={(e) =>
                  setCirAudience(e.target.value as 'All' | 'Parents' | 'Students' | 'Staff')
                }
              >
                <option value="All">All</option>
                <option value="Parents">Parents</option>
                <option value="Students">Students</option>
                <option value="Staff">Staff</option>
              </select>
            </div>
            <div>
              <label className="label-academic">Summary / Instructions</label>
              <textarea
                rows={3}
                className="input-academic"
                placeholder="Brief details for recipients..."
                value={cirSummary}
                onChange={(e) => setCirSummary(e.target.value)}
              />
            </div>
            <button
              type="button"
              disabled={!cirTitle.trim()}
              onClick={() =>
                createCircularMutation.mutate({
                  referenceNo: cirRef.trim(),
                  title: cirTitle.trim(),
                  audience: cirAudience,
                  publishedAt: new Date().toISOString().slice(0, 10),
                  summary:
                    cirSummary.trim() || `Issued by Principal’s Office for ${cirAudience}.`,
                })
              }
              className="btn-primary w-full"
            >
              <Plus className="h-4 w-4" />
              Publish Circular
            </button>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {circulars.map((c) => (
              <div key={c.id} className="card-academic flex items-start justify-between gap-4 p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge-navy">{c.referenceNo}</span>
                    <span className="badge-gold">{c.audience}</span>
                    <span className="text-xs text-charcoal-400">{formatDate(c.publishedAt)}</span>
                  </div>
                  <p className="mt-2 font-serif text-lg font-semibold text-navy">{c.title}</p>
                  <p className="mt-1 text-sm text-charcoal-500">{c.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteCircularMutation.mutate(c.id)}
                  className="rounded p-1.5 text-red-600 hover:bg-red-50"
                  aria-label="Delete circular"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Gallery Manager */}
      {tab === 'gallery' && (
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Create Album */}
            <div className="card-academic space-y-3 p-5">
              <h3 className="font-serif text-lg font-semibold text-navy">Create Gallery Album</h3>
              <input
                className="input-academic"
                placeholder="Album title"
                value={albumTitle}
                onChange={(e) => setAlbumTitle(e.target.value)}
              />
              <input
                className="input-academic"
                placeholder="Category (e.g., Events)"
                value={albumCategory}
                onChange={(e) => setAlbumCategory(e.target.value)}
              />
              <textarea
                rows={2}
                className="input-academic"
                placeholder="Album description..."
                value={albumDescription}
                onChange={(e) => setAlbumDescription(e.target.value)}
              />
              <button
                type="button"
                disabled={!albumTitle.trim()}
                onClick={() =>
                  createAlbumMutation.mutate({
                    title: albumTitle.trim(),
                    category: albumCategory.trim() || 'Campus',
                    date: new Date().toISOString().slice(0, 10),
                    description: albumDescription.trim() || albumTitle.trim(),
                    coverUrl: gallery?.photos[0]?.imageUrl ?? cms.hero.imageUrl,
                  })
                }
                className="btn-primary w-full"
              >
                Create Album
              </button>
            </div>

            {/* Add Photo */}
            <div className="card-academic space-y-3 p-5">
              <h3 className="font-serif text-lg font-semibold text-navy">Upload / Add Photo</h3>
              <input
                className="input-academic"
                placeholder="Photo title"
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  className="input-academic"
                  value={photoAlbumId}
                  onChange={(e) => setPhotoAlbumId(e.target.value)}
                >
                  {(gallery?.albums ?? []).map((alb) => (
                    <option key={alb.id} value={alb.id}>
                      {alb.title}
                    </option>
                  ))}
                </select>
                <input
                  className="input-academic"
                  placeholder="Category"
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <input
                  className="input-academic flex-1"
                  placeholder="Image URL or upload file ->"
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
                      if (file) setPhotoUrl(await readFileAsDataUrl(file));
                    }}
                  />
                </label>
              </div>
              <input
                className="input-academic"
                placeholder="Caption (optional)"
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
              />
              <button
                type="button"
                disabled={!photoTitle.trim() || !photoUrl.trim()}
                onClick={() =>
                  addPhotoMutation.mutate({
                    albumId: photoAlbumId,
                    title: photoTitle.trim(),
                    category: photoCategory.trim() || 'Campus',
                    imageUrl: photoUrl.trim(),
                    caption: photoCaption.trim() || photoTitle.trim(),
                    takenAt: new Date().toISOString().slice(0, 10),
                  })
                }
                className="btn-primary w-full"
              >
                Add Photo
              </button>
            </div>

            {/* Add Video */}
            <div className="card-academic space-y-3 p-5">
              <h3 className="font-serif text-lg font-semibold text-navy">Add Gallery Video</h3>
              <input
                className="input-academic"
                placeholder="Video title"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  className="input-academic"
                  placeholder="Category"
                  value={videoCategory}
                  onChange={(e) => setVideoCategory(e.target.value)}
                />
                <input
                  className="input-academic"
                  placeholder="Duration (03:00)"
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                />
              </div>
              <input
                className="input-academic"
                placeholder="MP4 / Video URL"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />
              <button
                type="button"
                disabled={!videoTitle.trim() || !videoUrl.trim()}
                onClick={() =>
                  addVideoMutation.mutate({
                    title: videoTitle.trim(),
                    category: videoCategory.trim() || 'Campus',
                    duration: videoDuration.trim() || '03:00',
                    thumbnailUrl: gallery?.photos[0]?.imageUrl ?? cms.hero.imageUrl,
                    videoUrl: videoUrl.trim(),
                    description: videoTitle.trim(),
                    publishedAt: new Date().toISOString().slice(0, 10),
                  })
                }
                className="btn-primary w-full"
              >
                Add Video
              </button>
            </div>
          </div>

          {/* Existing Photos & Videos list */}
          <div className="card-academic p-6">
            <h3 className="mb-4 font-serif text-lg font-semibold text-navy">
              Published Photos ({gallery?.photos.length ?? 0}) & Videos ({gallery?.videos.length ?? 0})
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(gallery?.photos ?? []).map((pho) => (
                <div key={pho.id} className="overflow-hidden rounded-lg border border-navy/10 bg-ivory">
                  <img src={pho.imageUrl} alt={pho.title} className="h-32 w-full object-cover" />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-navy">{pho.title}</p>
                      <p className="text-[11px] text-charcoal-400">{pho.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deletePhotoMutation.mutate(pho.id)}
                      className="text-red-600 hover:text-red-800"
                      aria-label="Delete photo"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {(gallery?.videos.length ?? 0) > 0 && (
              <div className="mt-6 space-y-2 border-t border-navy/10 pt-4">
                {(gallery?.videos ?? []).map((v) => (
                  <div key={v.id} className="flex items-center justify-between rounded bg-ivory px-4 py-2.5 text-sm">
                    <span className="font-medium text-navy">
                      {v.title} ({v.duration})
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteVideoMutation.mutate(v.id)}
                      className="text-red-600 hover:text-red-800"
                      aria-label="Delete video"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Achievements, Testimonials, Facilities, Documents & SEO */}
      {tab === 'trust' && (
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Verified Achievements */}
            <div className="card-academic space-y-3 p-5">
              <h3 className="font-serif text-lg font-semibold text-navy">
                Publish Verified Achievement
              </h3>
              <input
                className="input-academic"
                placeholder="Achievement title"
                value={achTitle}
                onChange={(e) => setAchTitle(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  className="input-academic"
                  placeholder="Category"
                  value={achCategory}
                  onChange={(e) => setAchCategory(e.target.value)}
                />
                <input
                  className="input-academic"
                  placeholder="Year"
                  value={achYear}
                  onChange={(e) => setAchYear(e.target.value)}
                />
              </div>
              <textarea
                rows={2}
                className="input-academic"
                placeholder="Verified details..."
                value={achDesc}
                onChange={(e) => setAchDesc(e.target.value)}
              />
              <button
                type="button"
                disabled={!achTitle.trim() || !achDesc.trim()}
                onClick={() =>
                  addAchievementMutation.mutate({
                    title: achTitle.trim(),
                    category: achCategory.trim() || 'Academic',
                    year: achYear.trim() || '2026',
                    description: achDesc.trim(),
                  })
                }
                className="btn-primary w-full"
              >
                Publish Achievement
              </button>
              {cms.achievements.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded bg-ivory p-2.5 text-xs">
                  <span className="font-medium text-navy">{a.title}</span>
                  <button
                    type="button"
                    onClick={() => deleteAchievementMutation.mutate(a.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Parent Testimonials */}
            <TestimonialsManager testimonials={cms.testimonials} onNotify={notify} />

            {/* Approved Documents & SEO */}
            <div className="card-academic space-y-3 p-5">
              <h3 className="font-serif text-lg font-semibold text-navy">
                Approved Documents & SEO
              </h3>
              <input
                className="input-academic"
                placeholder="Document Title"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
              />
              <input
                className="input-academic"
                placeholder="Category"
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value)}
              />
              <button
                type="button"
                disabled={!docTitle.trim()}
                onClick={() =>
                  addDocumentMutation.mutate({
                    title: docTitle.trim(),
                    category: docCategory.trim() || 'Academic',
                    publishedAt: new Date().toISOString().slice(0, 10),
                    fileUrl: '#approved-document',
                  })
                }
                className="btn-primary w-full"
              >
                Publish Approved Document
              </button>
              {cms.documents.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded bg-ivory p-2.5 text-xs">
                  <span className="truncate font-medium text-navy">{d.title}</span>
                  <button
                    type="button"
                    onClick={() => deleteDocumentMutation.mutate(d.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              <div className="border-t border-navy/10 pt-3 space-y-2">
                <label className="label-academic">SEO Page Title</label>
                <input
                  className="input-academic"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                />
                <label className="label-academic">SEO Meta Description</label>
                <textarea
                  rows={2}
                  className="input-academic"
                  value={seoDesc}
                  onChange={(e) => setSeoDesc(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateHomeMutation.mutate({
                      seo: [
                        {
                          pageKey: 'home',
                          title: seoTitle,
                          description: seoDesc,
                          keywords: cms.seo[0]?.keywords || '',
                        },
                      ],
                    })
                  }
                  className="btn-outline-navy w-full py-2 text-xs"
                >
                  Save SEO Metadata
                </button>
              </div>
            </div>
          </div>

          {/* Facilities Availability Manager */}
          <div className="card-academic p-6">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Campus Facilities Availability Control
            </h3>
            <p className="mt-1 text-xs text-charcoal-500">
              Only facilities toggled as Available appear on the public website.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((fac) => (
                <div
                  key={fac.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-navy/10 bg-ivory p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">{fac.title}</p>
                    <p className="text-[11px] text-charcoal-400">{fac.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFacilityMutation.mutate(fac.id)}
                    className={`rounded px-2.5 py-1 font-heading text-[11px] font-semibold ${
                      fac.isAvailable
                        ? 'bg-forest text-white'
                        : 'border border-navy/20 bg-white text-charcoal-400'
                    }`}
                  >
                    {fac.isAvailable ? 'Published' : 'Hidden'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
