import React, { useState } from 'react';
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
  CheckCircle2,
  ClipboardCheck,
  FileText,
  IndianRupee,
  LayoutDashboard,
  MessageSquare,
  Send,
  UserCheck,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAuth } from '@/contexts/AuthContext';
import {
  useAttendance,
  useExamResults,
  useFees,
  useHomework,
  useParentLinkedStudents,
  useParentMessages,
} from '@/hooks/usePortalData';
import { useCirculars } from '@/hooks/usePublicContent';
import { portalService } from '@/services/portalService';
import type { SidebarNavItem } from '@/components/layout/Sidebar';
import type { AttendanceRecord, ExamResultRecord, FeeInvoiceRecord, HomeworkRecord, StudentRecord } from '@/types';
import { formatCurrencyINR, formatDate } from '@/utils/formatters';

export const PARENT_NAV_ITEMS: SidebarNavItem[] = [
  { label: 'Child Overview', to: '/parent', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { label: 'Attendance', to: '/parent/attendance', icon: <ClipboardCheck className="h-4 w-4" /> },
  { label: 'Academics & Results', to: '/parent/academics', icon: <Award className="h-4 w-4" /> },
  { label: 'Homework Status', to: '/parent/homework', icon: <BookOpen className="h-4 w-4" /> },
  { label: 'Fees & Payments', to: '/parent/fees', icon: <IndianRupee className="h-4 w-4" /> },
  { label: 'Circulars & Messages', to: '/parent/communication', icon: <MessageSquare className="h-4 w-4" /> },
];

function useActiveChild(): {
  children: StudentRecord[];
  activeChild: StudentRecord | undefined;
  selectedId: string;
  setSelectedId: (id: string) => void;
  isLoading: boolean;
} {
  const { user } = useAuth();
  const { data: children = [], isLoading } = useParentLinkedStudents(user?.id);
  const [selectedId, setSelectedId] = useState<string>('');
  const activeChild = children.find((c) => c.id === selectedId) ?? children[0];
  return {
    children,
    activeChild,
    selectedId: activeChild?.id ?? '',
    setSelectedId,
    isLoading,
  };
}

const ChildSwitcherBar: React.FC<{
  childrenList: StudentRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ childrenList, selectedId, onSelect }) => {
  if (childrenList.length === 0) return null;

  return (
    <div className="card-academic flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-gold bg-white p-4">
      <div className="flex items-center gap-2.5 text-navy">
        <UserCheck className="h-5 w-5 text-gold-700" />
        <span className="font-heading text-xs font-semibold uppercase tracking-wider">
          Linked Student Profile
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {childrenList.map((child) => (
          <button
            key={child.id}
            type="button"
            onClick={() => onSelect(child.id)}
            className={`rounded-md px-3.5 py-2 font-heading text-xs font-semibold transition ${
              child.id === selectedId
                ? 'bg-navy text-white'
                : 'border border-navy/20 bg-ivory text-navy hover:border-gold'
            }`}
          >
            {child.fullName} ({child.className} - {child.sectionName})
          </button>
        ))}
      </div>
    </div>
  );
};

export const ParentOverviewPage: React.FC = () => {
  const { children, activeChild, selectedId, setSelectedId, isLoading } = useActiveChild();
  const { data: fees = [] } = useFees(activeChild?.id);
  const { data: results = [] } = useExamResults(activeChild?.id);

  if (isLoading) return <LoadingSpinner label="Loading linked child profile..." />;
  if (!activeChild) {
    return (
      <div className="card-academic p-8 text-center text-sm text-charcoal-500">
        No linked student profiles found for your parent account. Please contact the School Office.
      </div>
    );
  }

  const pendingFee = fees
    .filter((f) => f.status !== 'PAID')
    .reduce((sum, f) => sum + (f.amountDue - f.amountPaid), 0);

  return (
    <div className="space-y-6">
      <ChildSwitcherBar
        childrenList={children}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <div className="card-academic p-6">
        <span className="badge-navy">Admission No: {activeChild.admissionNo}</span>
        <h2 className="mt-2 font-serif text-2xl font-bold text-navy">{activeChild.fullName}</h2>
        <p className="mt-1 text-sm text-charcoal-500">
          {activeChild.className} - Section {activeChild.sectionName} • Roll No. {activeChild.rollNumber}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard
          label="Attendance Rate"
          value={`${activeChild.attendancePercentage}%`}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="forest"
        />
        <StatCard
          label="Exam Assessments"
          value={results.length}
          sublabel="Published results"
          icon={<Award className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          label="Pending Fee Balance"
          value={formatCurrencyINR(pendingFee)}
          icon={<IndianRupee className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <NotificationPanel />
    </div>
  );
};

export const ParentAttendancePage: React.FC = () => {
  const { children, activeChild, selectedId, setSelectedId, isLoading } = useActiveChild();
  const { data: attendance = [] } = useAttendance({ studentId: activeChild?.id });

  if (isLoading) return <LoadingSpinner label="Loading attendance..." />;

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
      <ChildSwitcherBar childrenList={children} selectedId={selectedId} onSelect={setSelectedId} />
      <h2 className="font-serif text-2xl font-bold text-navy">
        Attendance Monitoring — {activeChild?.fullName}
      </h2>
      <DataTable data={attendance} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const ParentAcademicsPage: React.FC = () => {
  const { children, activeChild, selectedId, setSelectedId, isLoading } = useActiveChild();
  const { data: results = [] } = useExamResults(activeChild?.id);

  if (isLoading) return <LoadingSpinner label="Loading academic results..." />;

  const cols: DataTableColumn<ExamResultRecord>[] = [
    { key: 'exam', header: 'Examination', render: (r) => r.examTitle },
    { key: 'sub', header: 'Subject', render: (r) => <span className="font-semibold text-navy">{r.subject}</span> },
    { key: 'marks', header: 'Marks', render: (r) => `${r.marksObtained} / ${r.maxMarks}` },
    { key: 'grade', header: 'Grade', render: (r) => <span className="badge-forest">{r.grade}</span> },
    { key: 'rem', header: 'Teacher Remarks', render: (r) => r.remarks || '—' },
  ];

  return (
    <div className="space-y-6">
      <ChildSwitcherBar childrenList={children} selectedId={selectedId} onSelect={setSelectedId} />
      <h2 className="font-serif text-2xl font-bold text-navy">
        Academic Performance & Results — {activeChild?.fullName}
      </h2>

      {results.length > 0 && (
        <div className="card-academic p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="marksObtained" fill="#263C32" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <DataTable data={results} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const ParentHomeworkPage: React.FC = () => {
  const { children, activeChild, selectedId, setSelectedId, isLoading } = useActiveChild();
  const { data: homework = [] } = useHomework(activeChild?.classSectionId);

  if (isLoading) return <LoadingSpinner label="Loading homework status..." />;

  const cols: DataTableColumn<HomeworkRecord>[] = [
    { key: 'title', header: 'Assignment', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'due', header: 'Due Date', render: (r) => formatDate(r.dueDate) },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.submissionStatus === 'SUBMITTED' ? 'badge-forest' : 'badge-gold'}>
          {r.submissionStatus || 'PENDING'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <ChildSwitcherBar childrenList={children} selectedId={selectedId} onSelect={setSelectedId} />
      <h2 className="font-serif text-2xl font-bold text-navy">
        Homework Status — {activeChild?.fullName}
      </h2>
      <DataTable data={homework} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const ParentFeesPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { children, activeChild, selectedId, setSelectedId, isLoading } = useActiveChild();
  const { data: fees = [] } = useFees(activeChild?.id);

  const payMutation = useMutation({
    mutationFn: portalService.markFeePaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'fees'] });
    },
  });

  if (isLoading) return <LoadingSpinner label="Loading fee records..." />;

  const cols: DataTableColumn<FeeInvoiceRecord>[] = [
    { key: 'inv', header: 'Invoice #', render: (r) => <span className="font-semibold text-navy">{r.invoiceNo}</span> },
    { key: 'term', header: 'Description', render: (r) => r.termLabel },
    { key: 'due', header: 'Due Amount', render: (r) => formatCurrencyINR(r.amountDue) },
    { key: 'date', header: 'Due Date', render: (r) => formatDate(r.dueDate) },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.status === 'PAID' ? 'badge-forest' : 'badge-gold'}>{r.status}</span>
      ),
    },
    {
      key: 'act',
      header: 'Payment',
      render: (r) =>
        r.status !== 'PAID' ? (
          <button
            type="button"
            onClick={() => payMutation.mutate(r.id)}
            className="rounded bg-navy px-3 py-1 font-heading text-xs font-semibold text-white hover:bg-navy-800"
          >
            Pay Now
          </button>
        ) : (
          <span className="text-xs text-charcoal-400">Paid {r.paidDate}</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <ChildSwitcherBar childrenList={children} selectedId={selectedId} onSelect={setSelectedId} />
      <h2 className="font-serif text-2xl font-bold text-navy">
        Fee Information & Payment History — {activeChild?.fullName}
      </h2>
      <DataTable data={fees} columns={cols} keyExtractor={(r) => r.id} />
    </div>
  );
};

export const ParentCommunicationPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { activeChild } = useActiveChild();
  const { data: circulars = [] } = useCirculars({ audience: 'Parents' });
  const { data: messages = [] } = useParentMessages(user?.id);
  const [teacherName, setTeacherName] = useState(
    'Prof. Aniruddha Chatterjee (Class VIII - A Mentor)'
  );
  const [messageText, setMessageText] = useState('');
  const [sentConfirm, setSentConfirm] = useState(false);

  const sendMutation = useMutation({
    mutationFn: portalService.sendParentMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'parent-messages'] });
      setMessageText('');
      setSentConfirm(true);
      setTimeout(() => setSentConfirm(false), 3500);
    },
  });

  return (
    <div className="space-y-8">
      <h2 className="font-serif text-2xl font-bold text-navy">
        School Circulars & Teacher Communication
      </h2>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 text-navy">
            <FileText className="h-5 w-5 text-gold-700" />
            <h3 className="font-serif text-xl font-semibold">Circulars for Parents</h3>
          </div>
          {circulars.map((c) => (
            <div key={c.id} className="card-academic p-5">
              <div className="flex items-center justify-between">
                <span className="badge-navy">{c.referenceNo}</span>
                <span className="text-xs text-charcoal-400">{formatDate(c.publishedAt)}</span>
              </div>
              <h4 className="mt-2 font-serif text-lg font-semibold text-navy">{c.title}</h4>
              <p className="mt-1 text-sm text-charcoal-500">{c.summary}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="card-academic p-6">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Message Class Teacher / Mentor
            </h3>
            <p className="mt-1 text-xs text-charcoal-500">
              Send an academic or pastoral note directly to your child’s class teacher.
            </p>
            <div className="mt-4 space-y-4">
              <select
                className="input-academic"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
              >
                <option value="Prof. Aniruddha Chatterjee (Class VIII - A Mentor)">
                  Prof. Aniruddha Chatterjee (Class VIII - A Mentor)
                </option>
                <option value="Smt. Vasudha Menon (Class V - B Mentor)">
                  Smt. Vasudha Menon (Class V - B Mentor)
                </option>
              </select>
              <textarea
                rows={4}
                className="input-academic"
                placeholder="Write your message..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
              />
              <button
                type="button"
                disabled={!messageText.trim() || sendMutation.isPending}
                onClick={() =>
                  sendMutation.mutate({
                    parentId: user?.id ?? 'usr-parent-1',
                    parentName: user?.fullName ?? 'Parent',
                    teacherName,
                    studentName: activeChild?.fullName ?? 'Student',
                    message: messageText.trim(),
                  })
                }
                className="btn-primary"
              >
                <Send className="h-4 w-4" />
                Send Message to Teacher
              </button>
              {sentConfirm && (
                <p className="flex items-center gap-2 text-sm text-forest">
                  <CheckCircle2 className="h-4 w-4" />
                  Your message has been delivered to the class teacher.
                </p>
              )}
            </div>
          </div>

          {messages.length > 0 && (
            <div className="card-academic p-5">
              <h4 className="font-serif text-base font-semibold text-navy">Sent Messages</h4>
              <ul className="mt-3 space-y-3">
                {messages.map((m) => (
                  <li key={m.id} className="rounded-lg bg-ivory p-3 text-xs">
                    <div className="flex items-center justify-between font-semibold text-navy">
                      <span>To: {m.teacherName}</span>
                      <span className="badge-forest">{m.status}</span>
                    </div>
                    <p className="mt-1 text-charcoal-500">{m.message}</p>
                    <p className="mt-1 text-[11px] text-charcoal-400">
                      Regarding {m.studentName} • {formatDate(m.sentAt)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
