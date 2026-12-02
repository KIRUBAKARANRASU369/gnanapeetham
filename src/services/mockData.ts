import heroCampusImg from '@/assets/hero-campus.jpg';
import libraryImg from '@/assets/facility-library.jpg';
import scienceImg from '@/assets/facility-science.jpg';
import assemblyImg from '@/assets/campus-assembly.jpg';
import sriRamakrishnaImg from '@/assets/sri-ramakrishna.jpg';
import sriSaradaDeviImg from '@/assets/sri-sarada-devi.jpg';
import swamiVivekanandaImg from '@/assets/swami-vivekananda.jpg';
import parentLakshmiImg from '@/assets/parent-lakshmi.jpg';
import parentPrakashImg from '@/assets/parent-prakash.jpg';
import type {
  AcademicWing,
  AdmissionEnquiryRecord,
  AdminOverviewStats,
  AnnouncementItem,
  AttendanceRecord,
  AuthUser,
  CircularItem,
  ClassSectionRecord,
  CmsHomeContent,
  ContactEnquiryRecord,
  EventItem,
  ExamRecord,
  ExamResultRecord,
  FacilityItem,
  FeeInvoiceRecord,
  GalleryAlbum,
  GalleryPhoto,
  GalleryVideo,
  HomeworkRecord,
  LearningResource,
  LeaveRequestRecord,
  NewsItem,
  NotificationItem,
  ParentRecord,
  StudentRecord,
  SubjectRecord,
  TeacherRecord,
  TimetableEntry,
} from '@/types';

/**
 * Development-only mock dataset.
 * Active ONLY when VITE_ENABLE_MOCK_API=true.
 * In production, all services call the FastAPI backend at VITE_API_BASE_URL.
 * Note: Configurable placeholders are used where official school credentials/records
 * are awaiting confirmation via the Admin CMS.
 */

export const MOCK_USERS: (AuthUser & { password: string })[] = [
  {
    id: 'usr-super-1',
    email: 'superadmin@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Swami Atmapriyananda (System Trustee)',
    role: 'SUPER_ADMIN',
    designation: 'Super Administrator',
    phone: '+91 98000 00001',
  },
  {
    id: 'usr-admin-1',
    email: 'admin@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Sri Rajeshwar Kulkarni',
    role: 'SCHOOL_ADMIN',
    designation: 'School Administrative Officer',
    phone: '+91 98000 00002',
  },
  {
    id: 'usr-principal-1',
    email: 'principal@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Dr. Meenakshi Deshmukh',
    role: 'PRINCIPAL',
    designation: 'Principal',
    phone: '+91 98000 00003',
  },
  {
    id: 'usr-teacher-1',
    email: 'teacher@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Prof. Aniruddha Chatterjee',
    role: 'TEACHER',
    designation: 'Senior Faculty — Science & Mathematics',
    department: 'Science',
    phone: '+91 98000 00004',
  },
  {
    id: 'usr-student-1',
    email: 'student@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Aarav Sharma',
    role: 'STUDENT',
    designation: 'Student',
    classSectionId: 'cls-8a',
    phone: '+91 98000 00005',
  },
  {
    id: 'usr-parent-1',
    email: 'parent@srkmcbseschool.edu.in',
    password: 'Password@123',
    fullName: 'Smt. Kavita Sharma',
    role: 'PARENT',
    designation: 'Parent / Guardian',
    linkedStudentIds: ['stu-1', 'stu-2'],
    phone: '+91 98000 00006',
  },
];

export let mockCmsHomeContent: CmsHomeContent = {
  hero: {
    badgeText: 'Inspired by Ramakrishna Mission Educational Ideals',
    heading: 'Education for Excellence. Values for Life.',
    subheading:
      'Developing knowledge, character and confidence through holistic education inspired by the ideals of Sri Ramakrishna, Maa Sarada Devi and Swami Vivekananda.',
    primaryCtaLabel: 'Explore Our School',
    primaryCtaPath: '/about',
    secondaryCtaLabel: 'Admissions Enquiry',
    secondaryCtaPath: '/admissions',
    imageUrl: heroCampusImg,
    slides: [heroCampusImg, assemblyImg, libraryImg, scienceImg],
  },
  welcomeTitle: 'A Sanctuary of Man-Making & Character-Building Education',
  welcomeBody: [
    'Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) is envisioned as a calm, disciplined, and intellectually vibrant learning community rooted in India’s timeless spiritual and ethical heritage while embracing contemporary pedagogical excellence.',
    'Guided by Swami Vivekananda’s ideal that education is the manifestation of the perfection already in man, our institution nurtures clarity of thought, scientific temper, reverence for culture, and selfless service to society.',
  ],
  aboutSummary:
    'Designed for foundational, preparatory, middle, and secondary learning in alignment with the National Education Policy (NEP) and CBSE framework, the school integrates academic rigour with daily reflection, yoga, arts, and community stewardship.',
  vision:
    'To awaken intellectual excellence, moral courage, and compassionate citizenship in every learner through value-based, holistic education.',
  mission: [
    'Foster conceptual mastery, critical inquiry, and lifelong curiosity across languages, sciences, mathematics, and humanities.',
    'Cultivate self-discipline, truthfulness, empathy, and respect for all traditions through daily value education and service.',
    'Provide a safe, serene, and technology-enabled campus where teachers act as mentors and role models.',
    'Partner transparently with parents to support each child’s balanced physical, mental, and ethical growth.',
  ],
  coreValues: [
    {
      title: 'Shraddha (Faith & Earnestness)',
      description: 'Approaching learning and duty with sincerity, humility, and self-confidence.',
    },
    {
      title: 'Seva (Selfless Service)',
      description: 'Recognizing service to humanity and community care as an essential part of life.',
    },
    {
      title: 'Satyam (Truth & Integrity)',
      description: 'Upholding honesty in thought, word, and academic conduct at all times.',
    },
    {
      title: 'Samanvaya (Harmony)',
      description: 'Harmonizing modern scientific inquiry with timeless Indian wisdom and respect for diversity.',
    },
  ],
  whyChooseUs: [
    {
      title: 'Character-Centred Pedagogy',
      description: 'Value education and mindfulness are woven naturally into daily assemblies, classroom dialogue, and mentorship.',
    },
    {
      title: 'Balanced Academic Rigour',
      description: 'Structured, concept-driven instruction aligned with NCERT & CBSE curricular expectations as confirmed by school leadership.',
    },
    {
      title: 'Dedicated & Caring Faculty',
      description: 'Educators selected for subject mastery, pedagogical empathy, and commitment to student well-being.',
    },
    {
      title: 'Serene & Purpose-Built Campus',
      description: 'Thoughtfully planned classrooms, laboratories, library, and open spaces designed for focused, joyful learning.',
    },
  ],
  principalMessage: {
    name: 'Principal’s Office (Configurable via CMS)',
    designation: 'Principal, Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)',
    quote:
      '“Education is not the amount of information that is put into your brain and runs riot there, undigested, all your life. We must have life-building, man-making, character-making assimilation of ideas.” — Swami Vivekananda',
    messageParagraphs: [
      'Dear Parents, Students, and Well-Wishers, it is a privilege to welcome you to Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE). True schooling shapes not merely the intellect for examinations, but the heart and will for a purposeful life.',
      'Our endeavour is to create an atmosphere of quiet dignity, intellectual curiosity, and affectionate guidance where every child discovers their innate strengths. Alongside strong academic foundations, we place enduring emphasis on concentration, physical vitality, respectful conduct, and service to the community.',
      'This message and leadership profile can be updated directly by the School Administration through the Website CMS.',
    ],
  },
  inspirations: [
    {
      id: 'insp-1',
      name: 'Sri Ramakrishna Paramahamsa',
      epithet: 'Harmony of Religions & Purity of Heart',
      quote: '“As many faiths, so many paths.”',
      description:
        'His universal spiritual vision teaches our students reverence for truth, simplicity, and deep respect for every human being.',
      imageUrl: sriRamakrishnaImg,
    },
    {
      id: 'insp-2',
      name: 'Holy Mother Sri Sarada Devi',
      epithet: 'Unconditional Compassion & Quiet Strength',
      quote: '“If you want peace of mind, do not find fault with others. Learn to make the whole world your own.”',
      description:
        'Her life embodies patience, motherly care, and serene resilience—guiding our school’s nurturing pastoral environment.',
      imageUrl: sriSaradaDeviImg,
    },
    {
      id: 'insp-3',
      name: 'Swami Vivekananda',
      epithet: 'Man-Making Education & Fearless Service',
      quote: '“Arise, awake, and stop not till the goal is reached.”',
      description:
        'His clarion call for strength, scientific spirit, and character-building forms the core educational philosophy of our campus.',
      imageUrl: swamiVivekanandaImg,
    },
  ],
  coCurricularHighlights: [
    {
      title: 'Yoga & Morning Meditation',
      category: 'Wellness & Mindfulness',
      description: 'Daily guided breathing, yogasanas, and quiet reflection to cultivate concentration and calmness.',
    },
    {
      title: 'Classical Music, Arts & Crafts',
      category: 'Cultural Heritage',
      description: 'Structured exposure to Indian classical music, theatre, drawing, and traditional visual arts.',
    },
    {
      title: 'Sports & Physical Education',
      category: 'Athletics',
      description: 'Team games, athletics, and structured physical training fostering teamwork and sportsmanship.',
    },
    {
      title: 'Seva & Eco-Stewardship Clubs',
      category: 'Community Service',
      description: 'Campus gardening, cleanliness drives, and age-appropriate community outreach initiatives.',
    },
  ],
  admissionBannerNote:
    'Admissions enquiry for the upcoming academic session is open. Exact grade availability, fee structure, and interaction dates are governed by official school circulars.',
  contact: {
    schoolName: 'Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)',
    motto: 'Education for Excellence. Values for Life.',
    affiliationLabel: 'Proposed CBSE Curriculum Institution (Official Affiliation Code Pending Confirmation)',
    addressLine1: 'Pazhaveri Village, Thirumukkudal,',
    addressLine2: 'Uthiramerur Taluk, Kanchipuram District,',
    cityStatePin: 'Tamil Nadu – 631606, India.',
    phonePrimary: '+91 9003222725',
    phoneAdmissions: '9003222726, 9003222728',
    emailGeneral: 'officeadmin.rkmcbse@gmail.com',
    emailAdmissions: 'principal.rkmcbse@gmail.com',
    officeHours: 'Monday to Saturday: 8:30 AM – 3:30 PM (Closed on Gazetted Holidays)',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Pazhaveri+Village,+Thirumukkudal,+Uthiramerur+Taluk,+Kanchipuram+District,+Tamil+Nadu+631606,+India&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pazhaveri+Village,+Thirumukkudal,+Uthiramerur+Taluk,+Kanchipuram+District,+Tamil+Nadu+631606,+India',
    socialLinks: {
      instagram: 'https://www.instagram.com/',
      facebook: 'https://www.facebook.com/',
      x: 'https://x.com/',
      linkedin: 'https://www.linkedin.com/',
      youtube: 'https://www.youtube.com/',
    },
  },
  achievementsNote:
    'Verified student honours, Olympiad distinctions, and CBSE board milestones will be published here strictly after official confirmation by the School Academic Council.',
  achievements: [],
  testimonials: [
    {
      id: 'test-1',
      authorName: 'Mrs. S. Lakshmi',
      relation: 'Parent of Grade 4 student',
      studentGrade: 'Grade 4',
      photoUrl: parentLakshmiImg,
      rating: 5,
      content:
        "The school's value-based and activity-rich approach has brought out confidence and curiosity in my child.",
      isVerified: true,
      isPublished: true,
    },
    {
      id: 'test-2',
      authorName: 'Mr. R. Prakash',
      relation: 'Parent of Grade 2 student',
      studentGrade: 'Grade 2',
      photoUrl: parentPrakashImg,
      rating: 5,
      content:
        'A safe, nurturing and academically strong environment. We are happy with the individual attention and care.',
      isVerified: true,
      isPublished: true,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'Admissions',
      question: 'How do parents initiate an admission enquiry?',
      answer:
        'Parents may submit the Online Admission Enquiry Form on the Admissions page or visit the School Admissions Office during working hours. The admissions team will respond with confirmed grade openings and interaction schedules.',
    },
    {
      id: 'faq-2',
      category: 'Curriculum',
      question: 'Which grades are open for the upcoming academic session?',
      answer:
        'Confirmed class and section availability is published in the official Admissions Notification managed via the School Administration CMS. Please submit an enquiry for the specific stage you are considering.',
    },
    {
      id: 'faq-3',
      category: 'Documents',
      question: 'What documents are typically required at the time of admission?',
      answer:
        'Standard documents include the student’s Birth Certificate, Transfer Certificate (where applicable), previous academic progress record, passport-size photographs, and parent/student identity proof as per CBSE norms.',
    },
    {
      id: 'faq-4',
      category: 'Campus',
      question: 'Does the school provide value education alongside CBSE academics?',
      answer:
        'Yes. Daily assemblies, meditation, value-education sessions, yoga, and community service are integral to the school timetable alongside NCERT/CBSE academics.',
    },
  ],
  documents: [
    {
      id: 'doc-1',
      title: 'Academic Calendar & Holiday Schedule (Template / Pending Session Confirmation)',
      category: 'Academic',
      publishedAt: '2026-04-01',
      fileUrl: '#academic-calendar',
    },
    {
      id: 'doc-2',
      title: 'Admission Information Brochure & Document Checklist',
      category: 'Admissions',
      publishedAt: '2026-04-05',
      fileUrl: '#admission-checklist',
    },
  ],
  seo: [
    {
      pageKey: 'home',
      title: 'Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) | Education for Excellence. Values for Life.',
      description:
        'Holistic value-based CBSE education inspired by the ideals of Sri Ramakrishna, Maa Sarada Devi, and Swami Vivekananda.',
      keywords: 'Sri Ramakrishna Mission Vivekananda Jnanapeetham, CBSE School, Holistic Education, Value Education',
    },
  ],
};

export const mockAcademicWings: AcademicWing[] = [
  {
    id: 'wing-primary',
    title: 'Primary Education',
    subtitle: 'Foundational & Preparatory Learning Stage',
    description:
      'Focuses on joyful foundational literacy, numeracy, nature observation, storytelling, creative expression, and gentle habit formation in a nurturing environment.',
    highlights: [
      'Activity-based & experiential classroom learning',
      'Strong focus on reading fluency and foundational mathematics',
      'Art, craft, music, yoga, and outdoor play',
    ],
    statusNote: 'Exact grade intake confirmed per academic session circular.',
  },
  {
    id: 'wing-middle',
    title: 'Middle School',
    subtitle: 'Exploratory & Conceptual Stage',
    description:
      'Deepens analytical thinking across Mathematics, Integrated Sciences, Social Sciences, and Languages while introducing structured laboratory observation and project work.',
    highlights: [
      'Hands-on science & computer laboratory sessions',
      'Structured reading, debate, and communication workshops',
      'Value education & community service projects',
    ],
    statusNote: 'Aligned with NCERT & CBSE middle-stage framework as confirmed by school.',
  },
  {
    id: 'wing-secondary',
    title: 'Secondary Education',
    subtitle: 'Academic Mastery & Board Readiness Stage',
    description:
      'Prepares students with rigorous conceptual clarity, disciplined study habits, continuous diagnostic assessment, and ethical leadership for CBSE board pathways.',
    highlights: [
      'Subject-specialist mentorship and lab practicals',
      'Continuous formative & summative assessment support',
      'Career awareness, ethics, and resilience coaching',
    ],
    statusNote: 'Grade openings subject to official CBSE affiliation & school confirmation.',
  },
];

export const mockFacilities: FacilityItem[] = [
  {
    id: 'fac-smart-class',
    title: 'Smart Classrooms',
    category: 'Academic Spaces',
    description:
      'Well-ventilated, sunlit classrooms equipped with ergonomic furniture and interactive digital teaching boards for visual conceptual clarity.',
    imageUrl: heroCampusImg,
    isAvailable: true,
    specifications: ['Natural cross-ventilation', 'Interactive smart display', 'Student-centric seating'],
  },
  {
    id: 'fac-science-lab',
    title: 'Science Laboratories',
    category: 'Laboratories',
    description:
      'Dedicated Physics, Chemistry, and Biology laboratory spaces designed for safe, hands-on experimentation and scientific inquiry.',
    imageUrl: scienceImg,
    isAvailable: true,
    specifications: ['Safety-compliant lab benches', 'Optical microscopes & apparatus', 'Guided practical sessions'],
  },
  {
    id: 'fac-computer-lab',
    title: 'Computer Laboratories',
    category: 'Technology',
    description:
      'Structured computing workstations supporting digital literacy, algorithmic thinking, and supervised academic research.',
    imageUrl: scienceImg,
    isAvailable: true,
    specifications: ['Individual student workstations', 'Filtered academic internet access', 'Coding & ICT curriculum'],
  },
  {
    id: 'fac-library',
    title: 'Central Library & Reading Room',
    category: 'Learning Resources',
    description:
      'A serene teakwood reading room stocked with reference texts, literature, Ramakrishna-Vivekananda publications, and age-appropriate periodicals.',
    imageUrl: libraryImg,
    isAvailable: true,
    specifications: ['Quiet study tables', 'Curated multilingual collection', 'Reference & borrowing system'],
  },
  {
    id: 'fac-sports',
    title: 'Sports Facilities & Yoga Pavilion',
    category: 'Athletics & Wellness',
    description:
      'Outdoor playfields and a serene covered yoga pavilion for morning pranayama, athletics, and team sports under trained instructors.',
    imageUrl: assemblyImg,
    isAvailable: true,
    specifications: ['Morning yoga pavilion', 'Track & outdoor field games', 'First-aid readiness'],
  },
  {
    id: 'fac-auditorium',
    title: 'Auditorium & Prayer Hall',
    category: 'Culture & Assembly',
    description:
      'A dignified assembly and cultural hall hosting morning prayers, value-education talks, music recitals, and academic seminars.',
    isAvailable: true,
    specifications: ['Acoustic design', 'Stage lighting & sound', 'Seating for school assemblies'],
  },
  {
    id: 'fac-transport',
    title: 'School Transportation',
    category: 'Campus Services',
    description:
      'Planned bus routes with trained attendants and safety protocols; route coverage is confirmed annually by the Transport Office.',
    isAvailable: true,
    specifications: ['Route verification via Admissions Office', 'Trained bus attendants', 'Safety compliance checks'],
  },
  {
    id: 'fac-campus',
    title: 'Campus Infrastructure & Safety',
    category: 'Campus',
    description:
      'Green, pedestrian-friendly campus with filtered drinking water, CCTV monitoring in common corridors, and dedicated medical room.',
    imageUrl: heroCampusImg,
    isAvailable: true,
    specifications: ['24x7 campus security', 'Medical & first-aid infirmary', 'Eco-conscious green grounds'],
  },
];

const relativeDate = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export let mockAnnouncements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Admissions Open for Academic Session 2027–28',
    description:
      'Online admission enquiries and campus orientation appointments are open for Foundational, Preparatory & Middle stages.',
    link: '/admissions',
    publish_date: relativeDate(-5),
    expiry_date: relativeDate(45),
    status: 'published',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'ann-2',
    title: 'Annual Science & Inquiry Exhibition — "Pragya"',
    description:
      'Parents and well-wishers are cordially invited to view student working models at the Science Block Courtyard.',
    link: '/news-events',
    publish_date: relativeDate(-2),
    expiry_date: relativeDate(20),
    status: 'published',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'ann-3',
    title: 'National Youth Day & Swami Vivekananda Jayanti Observance',
    description:
      'Scheduled cultural & elocution programme registrations open for Classes IV–VIII.',
    link: '/campus-life',
    publish_date: relativeDate(10),
    expiry_date: relativeDate(35),
    status: 'scheduled',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'ann-4',
    title: 'Library Reading Week Book Fair Concluded',
    description: 'Thank you to all students and parents who visited the Central Library book display.',
    link: '/gallery',
    publish_date: relativeDate(-25),
    expiry_date: relativeDate(-3),
    status: 'published',
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export let mockNews: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Admissions Enquiry Open for Upcoming Academic Session',
    slug: 'admissions-enquiry-open',
    category: 'Announcement',
    summary:
      'Prospective parents may now submit online admission enquiries and schedule campus orientation visits through the Admissions Office.',
    content:
      'Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) welcomes admission enquiries for the upcoming academic session. Parents are requested to review the eligibility guidelines and submit the online enquiry form for an official callback from the Admissions Desk.',
    publishedAt: '2026-11-15',
    isPinned: true,
    isPublished: true,
  },
  {
    id: 'news-2',
    title: 'Guidelines for Morning Assembly, Uniform & Value Education Sessions',
    slug: 'morning-assembly-guidelines',
    category: 'Notice',
    summary:
      'Updated schedule for daily prayer, thought-for-the-day reflections, and Wednesday yoga sessions across all sections.',
    content:
      'All students are encouraged to arrive 10 minutes prior to the morning bell to participate serenely in the daily assembly, Shanti Path, and mindfulness reflection.',
    publishedAt: '2026-11-10',
    isPinned: false,
    isPublished: true,
  },
  {
    id: 'news-3',
    title: 'Library Reading Week & Vivekananda Literature Exhibition',
    slug: 'library-reading-week',
    category: 'Academic',
    summary:
      'A week-long curated book exhibition encouraging students to cultivate daily reading habits and reflective journaling.',
    content:
      'The Central Library will host a curated display of biographies, science discovery books, and Ramakrishna-Vivekananda youth literature during school hours.',
    publishedAt: '2026-11-02',
    isPinned: false,
    isPublished: true,
  },
];

export let mockEvents: EventItem[] = [
  {
    id: 'evt-1',
    title: 'National Youth Day & Swami Vivekananda Jayanti Observance',
    date: '2027-01-12',
    time: '08:30 AM – 11:30 AM',
    venue: 'School Auditorium & Prayer Hall',
    category: 'Spiritual',
    summary:
      'Vedic chanting, keynote address on Swami Vivekananda’s message to youth, student elocution, and community seva pledge.',
    description:
      'A solemn and inspiring morning gathering celebrating Swami Vivekananda’s Jayanti with student speeches, devotional music, and an exhibition on character building.',
    imageUrl: heroCampusImg,
    isPublished: true,
  },
  {
    id: 'evt-2',
    title: 'Annual Science & Inquiry Exhibition — "Pragya"',
    date: '2026-12-18',
    time: '09:30 AM – 01:30 PM',
    venue: 'Science Block & Courtyard',
    category: 'Academic',
    summary:
      'Student-led working models, environmental sustainability demonstrations, and mathematics puzzles open to parents.',
    description:
      'Students present experimental models and inquiry projects guided by faculty mentors, highlighting curiosity and scientific temper.',
    imageUrl: scienceImg,
    isPublished: true,
  },
  {
    id: 'evt-3',
    title: 'Annual Sports & Yoga Demonstration Day',
    date: '2027-01-26',
    time: '08:00 AM – 12:00 PM',
    venue: 'Main School Playfield',
    category: 'Sports',
    summary:
      'Flag hoisting, synchronized yoga formations, track events, and inter-house sportsmanship awards.',
    description:
      'Celebrating physical vitality, teamwork, and national spirit on Republic Day morning with athletics and rhythmic yoga.',
    imageUrl: libraryImg,
    isPublished: true,
  },
];

export let mockCirculars: CircularItem[] = [
  {
    id: 'cir-1',
    referenceNo: 'SRKM/CIR/2026-27/014',
    title: 'Winter Uniform & Morning Timing Advisory',
    audience: 'Parents',
    publishedAt: '2026-11-20',
    summary: 'Advisory regarding prescribed winter uniform attire and morning gate timings effective December 1.',
  },
  {
    id: 'cir-2',
    referenceNo: 'SRKM/CIR/2026-27/012',
    title: 'Parent-Teacher Academic Review Meeting Schedule',
    audience: 'All',
    publishedAt: '2026-11-12',
    summary: 'Class-wise time slots for Term-I holistic progress review with class mentors.',
  },
  {
    id: 'cir-3',
    referenceNo: 'SRKM/CIR/2026-27/009',
    title: 'Library Book Return & Holiday Reading List',
    audience: 'Students',
    publishedAt: '2026-11-01',
    summary: 'Instructions for returning library books prior to term break and recommended reading titles.',
  },
];

export const mockAlbums: GalleryAlbum[] = [
  {
    id: 'alb-campus',
    title: 'Campus Architecture & Grounds',
    category: 'Campus',
    date: '2026-10-15',
    description: 'Serene academic blocks, shaded walkways, and open green spaces.',
    coverUrl: heroCampusImg,
    photoCount: 2,
  },
  {
    id: 'alb-academics',
    title: 'Library & Laboratories',
    category: 'Academics',
    date: '2026-10-22',
    description: 'Dedicated spaces for quiet study, reading, and scientific inquiry.',
    coverUrl: libraryImg,
    photoCount: 2,
  },
];

export let mockPhotos: GalleryPhoto[] = [
  {
    id: 'pho-1',
    albumId: 'alb-campus',
    title: 'Main Heritage Academic Block',
    category: 'Campus',
    imageUrl: heroCampusImg,
    caption: 'Morning sunlight across the main campus lawn and academic facade.',
    takenAt: '2026-10-15',
  },
  {
    id: 'pho-2',
    albumId: 'alb-academics',
    title: 'Central Library Reading Hall',
    category: 'Academics',
    imageUrl: libraryImg,
    caption: 'Quiet teakwood reading room overlooking campus greenery.',
    takenAt: '2026-10-22',
  },
  {
    id: 'pho-3',
    albumId: 'alb-academics',
    title: 'Composite Science Laboratory',
    category: 'Academics',
    imageUrl: scienceImg,
    caption: 'Equipped workbenches for guided physics, chemistry, and biology practicals.',
    takenAt: '2026-10-24',
  },
  {
    id: 'pho-4',
    albumId: 'alb-campus',
    title: 'Morning Yoga & Courtyard Pavilion',
    category: 'Campus Life',
    imageUrl: assemblyImg,
    caption: 'Serene open-air stone pavilion for morning meditation, yoga, and cultural gatherings.',
    takenAt: '2026-10-26',
  },
];

export let mockVideos: GalleryVideo[] = [
  {
    id: 'vid-1',
    title: 'Campus Tour & Educational Philosophy Overview',
    category: 'Campus',
    duration: '03:45',
    thumbnailUrl: heroCampusImg,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'An introduction to the school campus, daily rhythm, and Ramakrishna Mission ideals.',
    publishedAt: '2026-10-20',
  },
  {
    id: 'vid-2',
    title: 'Inside Our Library & Science Laboratories',
    category: 'Academics',
    duration: '02:30',
    thumbnailUrl: scienceImg,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'A walkthrough of our reading room and hands-on learning facilities.',
    publishedAt: '2026-10-28',
  },
];

export let mockAdmissionEnquiries: AdmissionEnquiryRecord[] = [
  {
    id: 'adm-1',
    referenceNumber: 'SRKM-ADM-2026-101',
    studentName: 'Rohan Deshpande',
    dateOfBirth: '2016-05-14',
    applyingForStage: 'Primary Education',
    parentName: 'Sri Vivek Deshpande',
    email: 'vivek.deshpande@example.com',
    phone: '+91 98200 11223',
    previousSchool: 'Vidya Niketan Primary',
    city: 'Pune',
    message: 'Looking for value-based CBSE schooling near campus.',
    status: 'UNDER_REVIEW',
    submittedAt: '2026-11-24T09:30:00Z',
  },
  {
    id: 'adm-2',
    referenceNumber: 'SRKM-ADM-2026-102',
    studentName: 'Ananya Iyer',
    dateOfBirth: '2014-08-22',
    applyingForStage: 'Middle School',
    parentName: 'Smt. Lakshmi Iyer',
    email: 'lakshmi.iyer@example.com',
    phone: '+91 98200 44556',
    city: 'Bengaluru',
    status: 'NEW',
    submittedAt: '2026-11-28T14:15:00Z',
  },
];

export let mockContactEnquiries: ContactEnquiryRecord[] = [
  {
    id: 'cnt-1',
    name: 'Sri Prakash Nair',
    email: 'prakash.nair@example.com',
    phone: '+91 98111 22334',
    subject: 'Campus Visit Timing Request',
    message: 'Could we visit the campus this Saturday morning to meet the admissions counsellor?',
    status: 'OPEN',
    submittedAt: '2026-11-29T10:00:00Z',
  },
];

export let mockStudents: StudentRecord[] = [
  {
    id: 'stu-1',
    admissionNo: 'SRKM-2026-001',
    fullName: 'Aarav Sharma',
    classSectionId: 'cls-8a',
    className: 'Class VIII',
    sectionName: 'A',
    rollNumber: 1,
    parentId: 'usr-parent-1',
    parentName: 'Smt. Kavita Sharma',
    parentPhone: '+91 98000 00006',
    gender: 'Male',
    dateOfBirth: '2013-04-12',
    attendancePercentage: 95.5,
    status: 'ACTIVE',
  },
  {
    id: 'stu-2',
    admissionNo: 'SRKM-2026-002',
    fullName: 'Diya Sharma',
    classSectionId: 'cls-5b',
    className: 'Class V',
    sectionName: 'B',
    rollNumber: 7,
    parentId: 'usr-parent-1',
    parentName: 'Smt. Kavita Sharma',
    parentPhone: '+91 98000 00006',
    gender: 'Female',
    dateOfBirth: '2016-09-03',
    attendancePercentage: 97.0,
    status: 'ACTIVE',
  },
  {
    id: 'stu-3',
    admissionNo: 'SRKM-2026-003',
    fullName: 'Pranav Joshi',
    classSectionId: 'cls-8a',
    className: 'Class VIII',
    sectionName: 'A',
    rollNumber: 2,
    parentId: 'par-2',
    parentName: 'Sri Suresh Joshi',
    parentPhone: '+91 98000 00019',
    gender: 'Male',
    dateOfBirth: '2013-07-19',
    attendancePercentage: 91.2,
    status: 'ACTIVE',
  },
  {
    id: 'stu-4',
    admissionNo: 'SRKM-2026-004',
    fullName: 'Nandini Rao',
    classSectionId: 'cls-8a',
    className: 'Class VIII',
    sectionName: 'A',
    rollNumber: 3,
    parentId: 'par-3',
    parentName: 'Smt. Padma Rao',
    parentPhone: '+91 98000 00024',
    gender: 'Female',
    dateOfBirth: '2013-11-28',
    attendancePercentage: 98.1,
    status: 'ACTIVE',
  },
];

export let mockTeachers: TeacherRecord[] = [
  {
    id: 'tch-1',
    employeeCode: 'FAC-101',
    fullName: 'Prof. Aniruddha Chatterjee',
    email: 'teacher@srkmcbseschool.edu.in',
    phone: '+91 98000 00004',
    department: 'Science & Mathematics',
    qualification: 'M.Sc. Physics, B.Ed.',
    assignedClasses: ['Class VIII - A', 'Class IX - A'],
    subjects: ['Science', 'Mathematics'],
    status: 'ACTIVE',
  },
  {
    id: 'tch-2',
    employeeCode: 'FAC-102',
    fullName: 'Smt. Vasudha Menon',
    email: 'vasudha.menon@srkmcbseschool.edu.in',
    phone: '+91 98000 00008',
    department: 'Languages & Humanities',
    qualification: 'M.A. English, B.Ed.',
    assignedClasses: ['Class V - B', 'Class VIII - A'],
    subjects: ['English Literature', 'Value Education'],
    status: 'ACTIVE',
  },
];

export const mockParents: ParentRecord[] = [
  {
    id: 'usr-parent-1',
    fullName: 'Smt. Kavita Sharma',
    email: 'parent@srkmcbseschool.edu.in',
    phone: '+91 98000 00006',
    occupation: 'Architect',
    linkedStudents: [
      { id: 'stu-1', fullName: 'Aarav Sharma', className: 'Class VIII - A' },
      { id: 'stu-2', fullName: 'Diya Sharma', className: 'Class V - B' },
    ],
  },
];

export let mockClasses: ClassSectionRecord[] = [
  {
    id: 'cls-8a',
    className: 'Class VIII',
    sectionName: 'A',
    classTeacherId: 'tch-1',
    classTeacherName: 'Prof. Aniruddha Chatterjee',
    roomNumber: 'Academic Block - 204',
    capacity: 35,
    enrolledCount: 30,
  },
  {
    id: 'cls-5b',
    className: 'Class V',
    sectionName: 'B',
    classTeacherId: 'tch-2',
    classTeacherName: 'Smt. Vasudha Menon',
    roomNumber: 'Primary Wing - 102',
    capacity: 32,
    enrolledCount: 28,
  },
];

export let mockSubjects: SubjectRecord[] = [
  {
    id: 'sub-1',
    code: 'SCI-08',
    name: 'Integrated Science',
    department: 'Science',
    applicableStage: 'Middle School',
    creditsOrPeriods: 6,
  },
  {
    id: 'sub-2',
    code: 'MAT-08',
    name: 'Mathematics',
    department: 'Mathematics',
    applicableStage: 'Middle School',
    creditsOrPeriods: 6,
  },
  {
    id: 'sub-3',
    code: 'ENG-08',
    name: 'English Language & Literature',
    department: 'Languages',
    applicableStage: 'All Stages',
    creditsOrPeriods: 5,
  },
  {
    id: 'sub-4',
    code: 'VAL-01',
    name: 'Value Education & Cultural Heritage',
    department: 'Humanities',
    applicableStage: 'All Stages',
    creditsOrPeriods: 2,
  },
];

export let mockAttendance: AttendanceRecord[] = [
  {
    id: 'att-1',
    date: '2026-12-01',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    status: 'PRESENT',
    markedBy: 'Prof. Aniruddha Chatterjee',
  },
  {
    id: 'att-2',
    date: '2026-12-01',
    studentId: 'stu-3',
    studentName: 'Pranav Joshi',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    status: 'PRESENT',
    markedBy: 'Prof. Aniruddha Chatterjee',
  },
  {
    id: 'att-3',
    date: '2026-12-01',
    studentId: 'stu-4',
    studentName: 'Nandini Rao',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    status: 'LATE',
    markedBy: 'Prof. Aniruddha Chatterjee',
  },
  {
    id: 'att-4',
    date: '2026-11-30',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    status: 'PRESENT',
    markedBy: 'Prof. Aniruddha Chatterjee',
  },
];

export let mockHomework: HomeworkRecord[] = [
  {
    id: 'hw-1',
    title: 'Reflection & Refraction Lab Worksheet',
    subject: 'Integrated Science',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    assignedBy: 'Prof. Aniruddha Chatterjee',
    assignedDate: '2026-11-28',
    dueDate: '2026-12-04',
    description: 'Complete ray diagrams for convex and concave mirrors in your practical journal.',
    submissionStatus: 'PENDING',
  },
  {
    id: 'hw-2',
    title: 'Linear Equations Practice Set 4.2',
    subject: 'Mathematics',
    classSectionId: 'cls-8a',
    className: 'Class VIII - A',
    assignedBy: 'Prof. Aniruddha Chatterjee',
    assignedDate: '2026-11-26',
    dueDate: '2026-12-02',
    description: 'Solve questions 1 to 10 showing full algebraic verification.',
    submissionStatus: 'SUBMITTED',
  },
  {
    id: 'hw-3',
    title: 'Essay: Swami Vivekananda’s Ideal of Self-Reliance',
    subject: 'Value Education & Cultural Heritage',
    classSectionId: 'cls-5b',
    className: 'Class V - B',
    assignedBy: 'Smt. Vasudha Menon',
    assignedDate: '2026-11-27',
    dueDate: '2026-12-05',
    description: 'Write a 200-word reflection on one incident from Swami Vivekananda’s childhood.',
    submissionStatus: 'PENDING',
  },
];

export let mockExams: ExamRecord[] = [
  {
    id: 'exm-1',
    title: 'Periodic Assessment II',
    term: 'Term II (2026-27)',
    className: 'Class VIII - A',
    subject: 'Integrated Science',
    examDate: '2026-12-14',
    startTime: '09:00 AM',
    maxMarks: 50,
    status: 'SCHEDULED',
  },
  {
    id: 'exm-2',
    title: 'Periodic Assessment II',
    term: 'Term II (2026-27)',
    className: 'Class VIII - A',
    subject: 'Mathematics',
    examDate: '2026-12-16',
    startTime: '09:00 AM',
    maxMarks: 50,
    status: 'SCHEDULED',
  },
  {
    id: 'exm-3',
    title: 'Term I Half-Yearly Examination',
    term: 'Term I (2026-27)',
    className: 'Class VIII - A',
    subject: 'Integrated Science',
    examDate: '2026-09-22',
    startTime: '09:00 AM',
    maxMarks: 100,
    status: 'PUBLISHED',
  },
];

export let mockExamResults: ExamResultRecord[] = [
  {
    id: 'res-1',
    examId: 'exm-3',
    examTitle: 'Term I Half-Yearly Examination',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    className: 'Class VIII - A',
    subject: 'Integrated Science',
    marksObtained: 91,
    maxMarks: 100,
    grade: 'A1',
    remarks: 'Consistent experimental precision and conceptual clarity.',
  },
  {
    id: 'res-2',
    examId: 'exm-3',
    examTitle: 'Term I Half-Yearly Examination',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    className: 'Class VIII - A',
    subject: 'Mathematics',
    marksObtained: 88,
    maxMarks: 100,
    grade: 'A2',
    remarks: 'Very good problem solving.',
  },
  {
    id: 'res-3',
    examId: 'exm-3',
    examTitle: 'Term I Half-Yearly Examination',
    studentId: 'stu-2',
    studentName: 'Diya Sharma',
    className: 'Class V - B',
    subject: 'English Language & Literature',
    marksObtained: 94,
    maxMarks: 100,
    grade: 'A1',
    remarks: 'Expressive reading and neat presentation.',
  },
  {
    id: 'res-4',
    examId: 'exm-3',
    examTitle: 'Term I Half-Yearly Examination',
    studentId: 'stu-3',
    studentName: 'Pranav Joshi',
    className: 'Class VIII - A',
    subject: 'Integrated Science',
    marksObtained: 82,
    maxMarks: 100,
    grade: 'A2',
    remarks: 'Good effort in practicals.',
  },
];

export let mockTimetable: TimetableEntry[] = [
  {
    id: 'tt-1',
    day: 'Monday',
    period: 1,
    timeSlot: '08:30 – 09:15',
    subject: 'Integrated Science',
    teacherName: 'Prof. Aniruddha Chatterjee',
    className: 'Class VIII - A',
    room: 'Room 204',
  },
  {
    id: 'tt-2',
    day: 'Monday',
    period: 2,
    timeSlot: '09:15 – 10:00',
    subject: 'Mathematics',
    teacherName: 'Prof. Aniruddha Chatterjee',
    className: 'Class VIII - A',
    room: 'Room 204',
  },
  {
    id: 'tt-3',
    day: 'Monday',
    period: 3,
    timeSlot: '10:15 – 11:00',
    subject: 'English Literature',
    teacherName: 'Smt. Vasudha Menon',
    className: 'Class VIII - A',
    room: 'Room 204',
  },
  {
    id: 'tt-4',
    day: 'Tuesday',
    period: 1,
    timeSlot: '08:30 – 09:15',
    subject: 'Value Education & Yoga',
    teacherName: 'Smt. Vasudha Menon',
    className: 'Class VIII - A',
    room: 'Prayer Hall',
  },
  {
    id: 'tt-5',
    day: 'Wednesday',
    period: 2,
    timeSlot: '09:15 – 10:00',
    subject: 'Science Practical Lab',
    teacherName: 'Prof. Aniruddha Chatterjee',
    className: 'Class VIII - A',
    room: 'Composite Lab',
  },
];

export let mockFees: FeeInvoiceRecord[] = [
  {
    id: 'fee-1',
    invoiceNo: 'INV-2026-0801',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    className: 'Class VIII - A',
    termLabel: 'Term I Tuition & Lab Fee (2026-27)',
    amountDue: 18500,
    amountPaid: 18500,
    dueDate: '2026-07-15',
    paidDate: '2026-07-10',
    status: 'PAID',
  },
  {
    id: 'fee-2',
    invoiceNo: 'INV-2026-0802',
    studentId: 'stu-1',
    studentName: 'Aarav Sharma',
    className: 'Class VIII - A',
    termLabel: 'Term II Tuition & Activity Fee (2026-27)',
    amountDue: 18500,
    amountPaid: 0,
    dueDate: '2026-12-15',
    status: 'PENDING',
  },
  {
    id: 'fee-3',
    invoiceNo: 'INV-2026-0501',
    studentId: 'stu-2',
    studentName: 'Diya Sharma',
    className: 'Class V - B',
    termLabel: 'Term I Tuition Fee (2026-27)',
    amountDue: 15000,
    amountPaid: 15000,
    dueDate: '2026-07-15',
    paidDate: '2026-07-10',
    status: 'PAID',
  },
];

export let mockLeaveRequests: LeaveRequestRecord[] = [
  {
    id: 'lv-1',
    requesterId: 'usr-teacher-1',
    requesterName: 'Prof. Aniruddha Chatterjee',
    role: 'TEACHER',
    fromDate: '2026-12-10',
    toDate: '2026-12-11',
    reason: 'Attending CBSE Regional Science Pedagogy Workshop.',
    status: 'APPROVED',
  },
];

export const mockLearningResources: LearningResource[] = [
  {
    id: 'res-doc-1',
    title: 'Chapter 10: Light — Summary Notes & Ray Diagrams',
    subject: 'Integrated Science',
    className: 'Class VIII - A',
    resourceType: 'PDF',
    uploadedBy: 'Prof. Aniruddha Chatterjee',
    uploadedAt: '2026-11-25',
    url: '#resource-light-notes',
  },
  {
    id: 'res-doc-2',
    title: 'Swami Vivekananda: Karma Yoga Selected Readings',
    subject: 'Value Education & Cultural Heritage',
    className: 'Class VIII - A',
    resourceType: 'Reference',
    uploadedBy: 'Smt. Vasudha Menon',
    uploadedAt: '2026-11-18',
    url: '#resource-karma-yoga',
  },
];

export let mockNotifications: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'Term II Assessment Schedule Published',
    message: 'Periodic Assessment II timetable for Classes V–VIII is now available.',
    category: 'Academic',
    createdAt: '2026-11-29T08:00:00Z',
    isRead: false,
  },
  {
    id: 'not-2',
    title: 'Circular SRKM/CIR/2026-27/014',
    message: 'Winter uniform and morning gate timing advisory effective December 1.',
    category: 'Circular',
    createdAt: '2026-11-28T11:30:00Z',
    isRead: false,
  },
  {
    id: 'not-3',
    title: 'National Youth Day Preparations',
    message: 'Student speakers may register with the Cultural Committee before December 20.',
    category: 'Event',
    createdAt: '2026-11-25T15:20:00Z',
    isRead: true,
  },
];

export const mockAdminOverview: AdminOverviewStats = {
  totalStudents: 486,
  totalTeachers: 34,
  totalClasses: 18,
  attendanceRate: 94.8,
  pendingAdmissions: 14,
  upcomingEventsCount: 3,
  monthlyAttendanceTrend: [
    { month: 'Jul', rate: 93.4 },
    { month: 'Aug', rate: 94.1 },
    { month: 'Sep', rate: 95.2 },
    { month: 'Oct', rate: 93.9 },
    { month: 'Nov', rate: 94.8 },
  ],
  admissionFunnel: [
    { stage: 'Enquiries', count: 42 },
    { stage: 'Under Review', count: 18 },
    { stage: 'Interaction', count: 11 },
    { stage: 'Approved', count: 8 },
  ],
};
