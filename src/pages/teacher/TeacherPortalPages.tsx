import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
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
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  GraduationCap,
  LayoutDashboard,
  Plane,
  TrendingUp,
  Users,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { useAuth } from '@/contexts/AuthContext';
import {
  useClasses,
  useExamResults,
  useHomework,
  useLeaveRequests,
  useStudents,
  useTimetable,
} from '@/hooks/usePortalData';
import { useNews } from '@/hooks/usePublicContent';
import { portalService } from '@/services/portalService';
import type { SidebarNavItem } from '@/components/layout/Sidebar';
import type { ExamResultRecord, HomeworkRecord, StudentRecord, TimetableEntry } from '@/types';
import { formatDate } from '@/utils/formatters';

export const TEACHER_NAV_ITEMS: SidebarNavItem[] = [
  { label: 'Overview & Profile', to: '/teacher', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { label: 'Classes & Students', to: '/teacher/classes', icon: <Users className="h-4 w-4" /> },
  { label: 'Attendance Entry', to: '/teacher/attendance', icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: 'Homework', to: '/teacher/homework', icon: <BookOpen className="h-4 w-4" /> },
  { label: 'Marks & Results', to: '/teacher/marks', icon: <FilePlus2 className="h-4 w-4" /> },
  { label: 'Timetable', to: '/teacher/timetable', icon: <Calendar className="h-4 w-4" /> },
  { label: 'Student Performance', to: '/teacher/performance', icon: <TrendingUp className="h-4 w-4" /> },
  { label: 'Leave & Notices', to: '/teacher/leave', icon: <Plane className="h-4 w-4" /> },
];

const homeworkSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  subject: z.string().min(2, 'Subject is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  description: z.string().min(6, 'Description is required'),
});

const marksSchema = z.object({
  studentId: z.string().min(1),
  subject: z.string().min(2),
  examTitle: z.string().min(2),
  marksObtained: z.coerce.number().min(0).max(100),
  remarks: z.string().optional(),
});

export const TeacherOverviewPage: React.FC = () => {
  const { user } = useAuth();
  const { data: classes = [] } = useClasses();
  const { data: students = [] } = useStudents('cls-8a');
  const { data: homework = [] } = useHomework('cls-8a');
  const { data: newsRes } = useNews({ pageSize: 3 });

  return (
    <div className="space-y-8">
      <div className="card-academic flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-gold p-6">
        <div>
          <span className="badge-navy">Faculty Profile</span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-navy">{user?.fullName}</h2>
          <p className="text-sm text-charcoal-500">
            {user?.designation || 'Senior Faculty'} • Department: {user?.department || 'Science'}
          </p>
        </div>
        <div className="text-sm text-charcoal-500">
          <p>{user?.email}</p>
          <p>{user?.phone}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard label="Assigned Sections" value={classes.length} icon={<Users className="h-5 w-5" />} accent="navy" />
        <StatCard label="Class VIII-A Students" value={students.length} icon={<GraduationCap className="h-5 w-5" />} accent="forest" />
        <StatCard label="Active Homework" value={homework.length} icon={<BookOpen className="h-5 w-5" />} accent="gold" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">School Announcements</h3>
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

export const TeacherClassesPage: React.FC = () => {
  const { data: classes = [] } = useClasses();
  const { data: students = [] } = useStudents();

  const cols: DataTableColumn<StudentRecord>[] = [
    { key: 'roll', header: 'Roll', render: (r) => r.rollNumber },
    { key: 'adm', header: 'Admission No.', render: (r) => <span className="font-semibold text-navy">{r.admissionNo}</span> },
    { key: 'name', header: 'Student Name', render: (r) => r.fullName },
    { key: 'cls', header: 'Class', render: (r) => `${r.className} - ${r.sectionName}` },
    { key: 'att', header: 'Attendance', render: (r) => <span className="badge-forest">{r.attendancePercentage}%</span> },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Assigned Classes & Student Lists</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {classes.map((c) => (
          <div key={c.id} className="card-academic p-5">
            <span className="badge-gold">{c.roomNumber}</span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
              {c.className} - Section {c.sectionName}
            </h3>
            <p className="mt-1 text-xs text-charcoal-500">
              Class Mentor: {c.classTeacherName} • Enrolled: {c.enrolledCount}/{c.capacity}
            </p>
          </div>
        ))}
      </div>
      <DataTable
        data={students}
        columns={cols}
        keyExtractor={(r) => r.id}
        searchableFields={(r) => `${r.fullName} ${r.admissionNo} ${r.className}`}
      />
    </div>
  );
};

export const TeacherAttendancePage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: students = [] } = useStudents('cls-8a');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [statuses, setStatuses] = useState<Record<string, 'PRESENT' | 'ABSENT' | 'LATE'>>({});
  const [savedMsg, setSavedMsg] = useState(false);

  const mutation = useMutation({
    mutationFn: portalService.markAttendance,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'attendance'] });
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 3000);
    },
  });

  const handleSave = () => {
    const entries = students.map((s) => ({
      date,
      studentId: s.id,
      studentName: s.fullName,
      classSectionId: s.classSectionId,
      className: `${s.className} - ${s.sectionName}`,
      status: statuses[s.id] ?? 'PRESENT',
      markedBy: user?.fullName ?? 'Teacher',
    }));
    mutation.mutate(entries);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">Daily Attendance Entry</h2>
          <p className="text-sm text-charcoal-500">Class VIII - Section A</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-academic w-auto"
          />
          <button type="button" onClick={handleSave} className="btn-primary">
            Submit Attendance
          </button>
        </div>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-forest/30 bg-forest-50 px-4 py-3 text-sm text-forest">
          <CheckCircle2 className="h-4 w-4" />
          Attendance recorded for {formatDate(date)}.
        </div>
      )}

      <div className="card-academic overflow-hidden">
        <table className="min-w-full divide-y divide-navy/10 text-left text-sm">
          <thead className="bg-ivory">
            <tr>
              <th className="px-4 py-3 font-heading text-xs uppercase text-navy">Roll</th>
              <th className="px-4 py-3 font-heading text-xs uppercase text-navy">Student</th>
              <th className="px-4 py-3 font-heading text-xs uppercase text-navy">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/5">
            {students.map((s) => {
              const current = statuses[s.id] ?? 'PRESENT';
              return (
                <tr key={s.id}>
                  <td className="px-4 py-3">{s.rollNumber}</td>
                  <td className="px-4 py-3 font-semibold text-navy">{s.fullName}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {(['PRESENT', 'ABSENT', 'LATE'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatuses((prev) => ({ ...prev, [s.id]: st }))}
                          className={`rounded px-3 py-1 font-heading text-xs font-semibold ${
                            current === st
                              ? st === 'PRESENT'
                                ? 'bg-forest text-white'
                                : st === 'ABSENT'
                                ? 'bg-red-700 text-white'
                                : 'bg-gold text-navy-900'
                              : 'border border-navy/20 bg-white text-charcoal'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const TeacherHomeworkPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: homework = [] } = useHomework();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof homeworkSchema>>({
    resolver: zodResolver(homeworkSchema),
  });

  const mutation = useMutation({
    mutationFn: portalService.createHomework,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'homework'] });
      reset();
    },
  });

  const cols: DataTableColumn<HomeworkRecord>[] = [
    { key: 'title', header: 'Assignment', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    { key: 'due', header: 'Due Date', render: (r) => formatDate(r.dueDate) },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Homework Management</h2>
      <form
        onSubmit={handleSubmit((v) =>
          mutation.mutate({
            ...v,
            classSectionId: 'cls-8a',
            className: 'Class VIII - A',
            assignedBy: user?.fullName ?? 'Faculty',
            assignedDate: new Date().toISOString().slice(0, 10),
          })
        )}
        className="card-academic grid gap-4 p-6 sm:grid-cols-3"
      >
        <div>
          <label className="label-academic">Assignment Title</label>
          <input className="input-academic" {...register('title')} />
          {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>}
        </div>
        <div>
          <label className="label-academic">Subject</label>
          <input className="input-academic" defaultValue="Integrated Science" {...register('subject')} />
        </div>
        <div>
          <label className="label-academic">Due Date</label>
          <input type="date" className="input-academic" {...register('dueDate')} />
        </div>
        <div className="sm:col-span-3">
          <label className="label-academic">Instructions</label>
          <textarea rows={2} className="input-academic" {...register('description')} />
        </div>
        <div className="sm:col-span-3">
          <button type="submit" className="btn-primary">
            Assign Homework
          </button>
        </div>
      </form>
      <DataTable data={homework} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const TeacherMarksPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: students = [] } = useStudents('cls-8a');
  const { data: results = [] } = useExamResults();
  const { register, handleSubmit, reset } = useForm<z.infer<typeof marksSchema>>({
    resolver: zodResolver(marksSchema),
    defaultValues: { examTitle: 'Term I Half-Yearly Examination', subject: 'Integrated Science' },
  });

  const mutation = useMutation({
    mutationFn: portalService.recordExamResult,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'exam-results'] });
      reset();
    },
  });

  const cols: DataTableColumn<ExamResultRecord>[] = [
    { key: 'stu', header: 'Student', render: (r) => <span className="font-semibold text-navy">{r.studentName}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'exam', header: 'Exam', render: (r) => r.examTitle },
    { key: 'score', header: 'Marks', render: (r) => `${r.marksObtained}/${r.maxMarks}` },
    { key: 'grade', header: 'Grade', render: (r) => <span className="badge-forest">{r.grade}</span> },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Marks Entry & Exam Results</h2>
      <form
        onSubmit={handleSubmit((v) => {
          const stu = students.find((s) => s.id === v.studentId);
          const grade = v.marksObtained >= 90 ? 'A1' : v.marksObtained >= 80 ? 'A2' : 'B1';
          mutation.mutate({
            examId: 'exm-3',
            examTitle: v.examTitle,
            studentId: v.studentId,
            studentName: stu?.fullName ?? 'Student',
            className: 'Class VIII - A',
            subject: v.subject,
            marksObtained: v.marksObtained,
            maxMarks: 100,
            grade,
            remarks: v.remarks,
          });
        })}
        className="card-academic grid gap-4 p-6 sm:grid-cols-4"
      >
        <div>
          <label className="label-academic">Student</label>
          <select className="input-academic" {...register('studentId')}>
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-academic">Subject</label>
          <input className="input-academic" {...register('subject')} />
        </div>
        <div>
          <label className="label-academic">Marks (out of 100)</label>
          <input type="number" className="input-academic" {...register('marksObtained')} />
        </div>
        <div className="flex items-end">
          <button type="submit" className="btn-primary w-full">
            Save Marks
          </button>
        </div>
      </form>
      <DataTable data={results} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const TeacherTimetablePage: React.FC = () => {
  const { data: timetable = [] } = useTimetable();
  const cols: DataTableColumn<TimetableEntry>[] = [
    { key: 'day', header: 'Day', render: (r) => <span className="font-semibold text-navy">{r.day}</span> },
    { key: 'slot', header: 'Time', render: (r) => r.timeSlot },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'room', header: 'Room', render: (r) => r.room },
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Faculty Teaching Timetable</h2>
      <DataTable data={timetable} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const TeacherPerformancePage: React.FC = () => {
  const { data: results = [] } = useExamResults();
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Student Academic Performance</h2>
      <div className="card-academic p-6">
        <h3 className="font-serif text-lg font-semibold text-navy">
          Term Assessment Score Distribution
        </h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="studentName" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="marksObtained" fill="#142B49" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export const TeacherLeavePage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: leaves = [] } = useLeaveRequests();
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');

  const mutation = useMutation({
    mutationFn: portalService.submitLeaveRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'leave-requests'] });
      setFromDate('');
      setToDate('');
      setReason('');
    },
  });

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-navy">Faculty Leave Requests</h2>
      <div className="card-academic max-w-2xl space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-academic">From Date</label>
            <input type="date" className="input-academic" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          </div>
          <div>
            <label className="label-academic">To Date</label>
            <input type="date" className="input-academic" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label-academic">Reason</label>
          <textarea rows={2} className="input-academic" value={reason} onChange={(e) => setReason(e.target.value)} />
        </div>
        <button
          type="button"
          disabled={!fromDate || !toDate || !reason}
          onClick={() =>
            mutation.mutate({
              requesterId: user?.id ?? 'usr-teacher-1',
              requesterName: user?.fullName ?? 'Faculty',
              role: 'TEACHER',
              fromDate,
              toDate,
              reason,
            })
          }
          className="btn-primary"
        >
          Submit Leave Request
        </button>
      </div>

      <div className="space-y-3">
        {leaves.map((lv) => (
          <div key={lv.id} className="card-academic flex items-center justify-between p-4">
            <div>
              <p className="font-semibold text-navy">
                {formatDate(lv.fromDate)} to {formatDate(lv.toDate)}
              </p>
              <p className="text-sm text-charcoal-500">{lv.reason}</p>
            </div>
            <span className="badge-forest">{lv.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
