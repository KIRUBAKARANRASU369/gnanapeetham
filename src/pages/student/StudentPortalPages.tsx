import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { useAuth } from '@/contexts/AuthContext';
import {
  useAttendance,
  useExamResults,
  useExams,
  useHomework,
  useLearningResources,
  useTimetable,
} from '@/hooks/usePortalData';
import { useEvents, useNews } from '@/hooks/usePublicContent';
import { portalService } from '@/services/portalService';
import type { SidebarNavItem } from '@/components/layout/Sidebar';
import type { AttendanceRecord, ExamRecord, ExamResultRecord, HomeworkRecord, TimetableEntry } from '@/types';
import { formatDate } from '@/utils/formatters';

export const STUDENT_NAV_ITEMS: SidebarNavItem[] = [
  { label: 'Overview & Profile', to: '/student', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { label: 'Daily Timetable', to: '/student/timetable', icon: <Calendar className="h-4 w-4" /> },
  { label: 'Attendance History', to: '/student/attendance', icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: 'Homework & Assignments', to: '/student/homework', icon: <BookOpen className="h-4 w-4" /> },
  { label: 'Exams & Report Card', to: '/student/results', icon: <Award className="h-4 w-4" /> },
  { label: 'Learning Resources', to: '/student/resources', icon: <FolderKanban className="h-4 w-4" /> },
  { label: 'Events & Notices', to: '/student/events', icon: <Sparkles className="h-4 w-4" /> },
];

export const StudentOverviewPage: React.FC = () => {
  const { user } = useAuth();
  const { data: attendance = [] } = useAttendance({ studentId: 'stu-1' });
  const { data: homework = [] } = useHomework('cls-8a');
  const { data: results = [] } = useExamResults('stu-1');
  const { data: newsRes } = useNews({ pageSize: 3 });

  const avgScore = results.length
    ? Math.round(results.reduce((acc, r) => acc + r.marksObtained, 0) / results.length)
    : 0;

  return (
    <div className="space-y-8">
      <div className="card-academic flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-gold p-6">
        <div>
          <span className="badge-navy">Class VIII - Section A</span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-navy">{user?.fullName}</h2>
          <p className="text-sm text-charcoal-500">
            Admission No: SRKM-2026-001 • Roll No: 01 • Mentor: Prof. Aniruddha Chatterjee
          </p>
        </div>
        <div className="text-sm text-charcoal-500">
          <p>{user?.email}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard
          label="Attendance Standing"
          value="95.5%"
          sublabel={`${attendance.length} recent logs`}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="forest"
        />
        <StatCard
          label="Pending Homework"
          value={homework.filter((h) => h.submissionStatus === 'PENDING').length}
          sublabel={`${homework.length} total assigned`}
          icon={<BookOpen className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Latest Term Average"
          value={`${avgScore}%`}
          sublabel="Published assessments"
          icon={<Award className="h-5 w-5" />}
          accent="navy"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">Recent Announcements</h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {(newsRes?.items ?? []).map((n) => (
              <li key={n.id} className="py-3 first:pt-0 last:pb-0">
                <span className="badge-gold">{n.category}</span>
                <p className="mt-1 font-medium text-navy">{n.title}</p>
                <p className="text-xs text-charcoal-500">{n.summary}</p>
              </li>
            ))}
          </ul>
        </div>
        <NotificationPanel compact />
      </div>
    </div>
  );
};

export const StudentTimetablePage: React.FC = () => {
  const { data: timetable = [] } = useTimetable('Class VIII - A');
  const cols: DataTableColumn<TimetableEntry>[] = [
    { key: 'day', header: 'Day', render: (r) => <span className="font-semibold text-navy">{r.day}</span> },
    { key: 'period', header: 'Period', render: (r) => `Period ${r.period}` },
    { key: 'slot', header: 'Timing', render: (r) => r.timeSlot },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'tch', header: 'Faculty', render: (r) => r.teacherName },
    { key: 'room', header: 'Room', render: (r) => r.room },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Daily Class Timetable</h2>
      <DataTable data={timetable} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const StudentAttendancePage: React.FC = () => {
  const { data: attendance = [] } = useAttendance({ studentId: 'stu-1' });
  const cols: DataTableColumn<AttendanceRecord>[] = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.status === 'PRESENT' ? 'badge-forest' : 'badge-gold'}>
          {r.status}
        </span>
      ),
    },
    { key: 'by', header: 'Marked By', render: (r) => r.markedBy },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Attendance History</h2>
      <DataTable data={attendance} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const StudentHomeworkPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: homework = [] } = useHomework('cls-8a');
  const submitMutation = useMutation({
    mutationFn: portalService.submitHomework,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'homework'] });
    },
  });

  const cols: DataTableColumn<HomeworkRecord>[] = [
    { key: 'title', header: 'Assignment', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'due', header: 'Due Date', render: (r) => formatDate(r.dueDate) },
    { key: 'desc', header: 'Instructions', render: (r) => r.description },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.submissionStatus === 'SUBMITTED' ? 'badge-forest' : 'badge-gold'}>
          {r.submissionStatus || 'PENDING'}
        </span>
      ),
    },
    {
      key: 'act',
      header: 'Action',
      render: (r) =>
        r.submissionStatus !== 'SUBMITTED' ? (
          <button
            type="button"
            onClick={() => submitMutation.mutate(r.id)}
            className="rounded bg-navy px-2.5 py-1 font-heading text-xs font-semibold text-white hover:bg-navy-800"
          >
            Mark Submitted
          </button>
        ) : (
          <span className="text-xs text-forest font-medium">Completed</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Homework & Assignments</h2>
      <DataTable data={homework} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const StudentResultsPage: React.FC = () => {
  const { data: exams = [] } = useExams();
  const { data: results = [] } = useExamResults('stu-1');

  const examCols: DataTableColumn<ExamRecord>[] = [
    { key: 'title', header: 'Examination', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'date', header: 'Date & Time', render: (r) => `${formatDate(r.examDate)} • ${r.startTime}` },
    { key: 'status', header: 'Status', render: (r) => <span className="badge-navy">{r.status}</span> },
  ];

  const resCols: DataTableColumn<ExamResultRecord>[] = [
    { key: 'exam', header: 'Exam', render: (r) => r.examTitle },
    { key: 'sub', header: 'Subject', render: (r) => <span className="font-semibold text-navy">{r.subject}</span> },
    { key: 'score', header: 'Marks', render: (r) => `${r.marksObtained} / ${r.maxMarks}` },
    { key: 'grade', header: 'Grade', render: (r) => <span className="badge-forest">{r.grade}</span> },
    { key: 'rem', header: 'Remarks', render: (r) => r.remarks || '—' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy">
          Examination Schedule & Report Card
        </h2>
      </div>

      <div className="card-academic p-6">
        <h3 className="font-serif text-lg font-semibold text-navy">Subject-Wise Marks Overview</h3>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="marksObtained" fill="#142B49" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-serif text-xl font-semibold text-navy">Report Card Marks</h3>
        <DataTable data={results} columns={resCols} keyExtractor={(r) => r.id} />
      </div>

      <div>
        <h3 className="mb-3 font-serif text-xl font-semibold text-navy">Upcoming Exam Schedule</h3>
        <DataTable data={exams} columns={examCols} keyExtractor={(r) => r.id} />
      </div>
    </div>
  );
};

export const StudentResourcesPage: React.FC = () => {
  const { data: resources = [] } = useLearningResources();
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Learning Resources</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {resources.map((res) => (
          <div key={res.id} className="card-academic flex items-start gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="badge-gold">{res.resourceType}</span>
              <h3 className="mt-2 font-serif text-lg font-semibold text-navy">{res.title}</h3>
              <p className="mt-1 text-xs text-charcoal-500">
                {res.subject} • Uploaded by {res.uploadedBy} ({formatDate(res.uploadedAt)})
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StudentEventsPage: React.FC = () => {
  const { data: eventsRes } = useEvents({ pageSize: 10 });
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">School Events & Celebrations</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {(eventsRes?.items ?? []).map((evt) => (
          <div key={evt.id} className="card-academic p-5">
            <span className="badge-navy">{evt.category}</span>
            <h3 className="mt-2 font-serif text-lg font-semibold text-navy">{evt.title}</h3>
            <p className="mt-1 text-xs text-gold-700">
              {formatDate(evt.date)} • {evt.venue}
            </p>
            <p className="mt-2 text-sm text-charcoal-500">{evt.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
