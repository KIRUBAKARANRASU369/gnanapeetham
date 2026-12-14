import React, { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, Plus } from 'lucide-react';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import {
  useAttendance,
  useClasses,
  useExams,
  useExamResults,
  useHomework,
  useSubjects,
  useTeachers,
  useTimetable,
} from '@/hooks/usePortalData';
import { portalService } from '@/services/portalService';
import type {
  AttendanceRecord,
  ClassSectionRecord,
  ExamRecord,
  ExamResultRecord,
  HomeworkRecord,
  SubjectRecord,
  TimetableEntry,
} from '@/types';
import { formatDate } from '@/utils/formatters';

interface AdminAcademicsPageProps {
  defaultTab: 'classes' | 'attendance' | 'exams';
}

export const AdminAcademicsPage: React.FC<AdminAcademicsPageProps> = ({ defaultTab }) => {
  const queryClient = useQueryClient();
  const [subTab, setSubTab] = useState<
    'classes' | 'subjects' | 'attendance' | 'exams' | 'timetable' | 'homework'
  >(defaultTab);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setSubTab(defaultTab);
  }, [defaultTab]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // Form states
  const [newClassName, setNewClassName] = useState('');
  const [newSectionName, setNewSectionName] = useState('A');
  const [newRoom, setNewRoom] = useState('Academic Block - 205');

  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectCode, setNewSubjectCode] = useState('');

  const [examTitle, setExamTitle] = useState('Periodic Assessment II');
  const [examClass, setExamClass] = useState('Class VIII - A');
  const [examSubject, setExamSubject] = useState('Mathematics');
  const [examDate, setExamDate] = useState('2026-12-20');

  const [ttDay, setTtDay] = useState<TimetableEntry['day']>('Thursday');
  const [ttSlot, setTtSlot] = useState('10:15 – 11:00');
  const [ttSubject, setTtSubject] = useState('Integrated Science');
  const [ttClass, setTtClass] = useState('Class VIII - A');

  const { data: classes = [] } = useClasses();
  const { data: teachers = [] } = useTeachers();
  const { data: subjects = [] } = useSubjects();
  const { data: attendance = [] } = useAttendance();
  const { data: exams = [] } = useExams();
  const { data: results = [] } = useExamResults();
  const { data: timetable = [] } = useTimetable();
  const { data: homework = [] } = useHomework();

  const createClassMutation = useMutation({
    mutationFn: portalService.createClass,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'classes'] });
      setNewClassName('');
      showNotice('Class & Section added.');
    },
  });

  const createSubjectMutation = useMutation({
    mutationFn: portalService.createSubject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'subjects'] });
      setNewSubjectName('');
      setNewSubjectCode('');
      showNotice('Subject added.');
    },
  });

  const createExamMutation = useMutation({
    mutationFn: portalService.createExam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'exams'] });
      showNotice('Examination scheduled.');
    },
  });

  const createTimetableMutation = useMutation({
    mutationFn: portalService.createTimetableEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'timetable'] });
      showNotice('Timetable period added.');
    },
  });

  const classCols: DataTableColumn<ClassSectionRecord>[] = [
    { key: 'class', header: 'Class & Section', render: (r) => <span className="font-semibold text-navy">{r.className} - {r.sectionName}</span> },
    { key: 'teacher', header: 'Class Teacher', render: (r) => r.classTeacherName },
    { key: 'room', header: 'Room', render: (r) => r.roomNumber },
    { key: 'cap', header: 'Enrollment', render: (r) => `${r.enrolledCount} / ${r.capacity}` },
  ];

  const subjectCols: DataTableColumn<SubjectRecord>[] = [
    { key: 'code', header: 'Code', render: (r) => <span className="font-semibold text-navy">{r.code}</span> },
    { key: 'name', header: 'Subject Title', render: (r) => r.name },
    { key: 'dept', header: 'Department', render: (r) => r.department },
    { key: 'stage', header: 'Stage', render: (r) => r.applicableStage },
    { key: 'periods', header: 'Periods/Week', render: (r) => r.creditsOrPeriods },
  ];

  const attendanceCols: DataTableColumn<AttendanceRecord>[] = [
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'student', header: 'Student', render: (r) => <span className="font-semibold text-navy">{r.studentName}</span> },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.status === 'PRESENT' ? 'badge-forest' : 'badge-gold'}>{r.status}</span>
      ),
    },
    { key: 'by', header: 'Marked By', render: (r) => r.markedBy },
  ];

  const examCols: DataTableColumn<ExamRecord>[] = [
    { key: 'title', header: 'Assessment', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'date', header: 'Date & Time', render: (r) => `${formatDate(r.examDate)} • ${r.startTime}` },
    { key: 'status', header: 'Status', render: (r) => <span className="badge-gold">{r.status}</span> },
  ];

  const resultCols: DataTableColumn<ExamResultRecord>[] = [
    { key: 'stu', header: 'Student', render: (r) => <span className="font-semibold text-navy">{r.studentName}</span> },
    { key: 'exam', header: 'Examination', render: (r) => r.examTitle },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'marks', header: 'Score', render: (r) => `${r.marksObtained} / ${r.maxMarks}` },
    { key: 'grade', header: 'Grade', render: (r) => <span className="badge-forest">{r.grade}</span> },
  ];

  const ttCols: DataTableColumn<TimetableEntry>[] = [
    { key: 'day', header: 'Day', render: (r) => <span className="font-semibold text-navy">{r.day}</span> },
    { key: 'period', header: 'Period', render: (r) => `#${r.period} (${r.timeSlot})` },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'tch', header: 'Teacher', render: (r) => r.teacherName },
    { key: 'room', header: 'Room', render: (r) => r.room },
  ];

  const hwCols: DataTableColumn<HomeworkRecord>[] = [
    { key: 'title', header: 'Assignment', render: (r) => <span className="font-semibold text-navy">{r.title}</span> },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'cls', header: 'Class', render: (r) => r.className },
    { key: 'due', header: 'Due Date', render: (r) => formatDate(r.dueDate) },
    { key: 'by', header: 'Assigned By', render: (r) => r.assignedBy },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy">Academic Operations</h2>
        <p className="mt-1 text-sm text-charcoal-500">
          Manage classes, subjects, attendance logs, examinations, timetable, and homework.
        </p>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-forest/30 bg-forest-50 px-4 py-3 text-sm font-medium text-forest">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-navy/10 pb-3">
        {(
          [
            { id: 'classes', label: 'Classes & Sections' },
            { id: 'subjects', label: 'Subjects' },
            { id: 'attendance', label: 'Attendance Records' },
            { id: 'exams', label: 'Exams & Results' },
            { id: 'timetable', label: 'Timetable' },
            { id: 'homework', label: 'Homework' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`rounded-md px-3.5 py-2 font-heading text-xs font-semibold transition ${
              subTab === tab.id ? 'bg-navy text-white' : 'bg-white text-navy hover:bg-gold-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'classes' && (
        <div className="space-y-6">
          <div className="card-academic flex flex-wrap items-end gap-3 p-5">
            <div>
              <label className="label-academic">Class Name</label>
              <input
                className="input-academic"
                placeholder="e.g., Class IX"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Section</label>
              <input
                className="input-academic w-24"
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
              />
            </div>
            <div className="flex-1 min-w-[180px]">
              <label className="label-academic">Classroom</label>
              <input
                className="input-academic"
                value={newRoom}
                onChange={(e) => setNewRoom(e.target.value)}
              />
            </div>
            <button
              type="button"
              disabled={!newClassName.trim() || createClassMutation.isPending}
              onClick={() =>
                createClassMutation.mutate({
                  className: newClassName.trim(),
                  sectionName: newSectionName.trim() || 'A',
                  classTeacherId: teachers[0]?.id ?? 'tch-1',
                  classTeacherName: teachers[0]?.fullName ?? 'Faculty Mentor',
                  roomNumber: newRoom,
                  capacity: 35,
                  enrolledCount: 0,
                })
              }
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
              Add Class
            </button>
          </div>
          <DataTable data={classes} columns={classCols} keyExtractor={(r) => r.id} />
        </div>
      )}

      {subTab === 'subjects' && (
        <div className="space-y-6">
          <div className="card-academic flex flex-wrap items-end gap-3 p-5">
            <div>
              <label className="label-academic">Subject Code</label>
              <input
                className="input-academic"
                placeholder="e.g., HIN-08"
                value={newSubjectCode}
                onChange={(e) => setNewSubjectCode(e.target.value)}
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="label-academic">Subject Name</label>
              <input
                className="input-academic"
                placeholder="e.g., Hindi Course A"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
              />
            </div>
            <button
              type="button"
              disabled={!newSubjectCode || !newSubjectName || createSubjectMutation.isPending}
              onClick={() =>
                createSubjectMutation.mutate({
                  code: newSubjectCode,
                  name: newSubjectName,
                  department: 'Academic',
                  applicableStage: 'Middle School',
                  creditsOrPeriods: 5,
                })
              }
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
              Add Subject
            </button>
          </div>
          <DataTable data={subjects} columns={subjectCols} keyExtractor={(r) => r.id} />
        </div>
      )}

      {subTab === 'attendance' && (
        <DataTable
          data={attendance}
          columns={attendanceCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.studentName} ${r.className} ${r.status}`}
        />
      )}

      {subTab === 'exams' && (
        <div className="space-y-8">
          <div className="card-academic flex flex-wrap items-end gap-3 p-5">
            <div>
              <label className="label-academic">Exam Title</label>
              <input
                className="input-academic"
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Class</label>
              <input
                className="input-academic"
                value={examClass}
                onChange={(e) => setExamClass(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Subject</label>
              <input
                className="input-academic"
                value={examSubject}
                onChange={(e) => setExamSubject(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Date</label>
              <input
                type="date"
                className="input-academic"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={() =>
                createExamMutation.mutate({
                  title: examTitle,
                  term: 'Term II (2026-27)',
                  className: examClass,
                  subject: examSubject,
                  examDate,
                  startTime: '09:00 AM',
                  maxMarks: 100,
                  status: 'SCHEDULED',
                })
              }
              className="btn-primary"
            >
              Schedule Exam
            </button>
          </div>

          <div>
            <h3 className="mb-3 font-serif text-xl font-semibold text-navy">
              Examination Schedule
            </h3>
            <DataTable data={exams} columns={examCols} keyExtractor={(r) => r.id} />
          </div>
          <div>
            <h3 className="mb-3 font-serif text-xl font-semibold text-navy">
              Published Examination Results
            </h3>
            <DataTable data={results} columns={resultCols} keyExtractor={(r) => r.id} />
          </div>
        </div>
      )}

      {subTab === 'timetable' && (
        <div className="space-y-6">
          <div className="card-academic flex flex-wrap items-end gap-3 p-5">
            <div>
              <label className="label-academic">Day</label>
              <select
                className="input-academic"
                value={ttDay}
                onChange={(e) => setTtDay(e.target.value as TimetableEntry['day'])}
              >
                {(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const).map(
                  (d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="label-academic">Time Slot</label>
              <input
                className="input-academic"
                value={ttSlot}
                onChange={(e) => setTtSlot(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Class</label>
              <input
                className="input-academic"
                value={ttClass}
                onChange={(e) => setTtClass(e.target.value)}
              />
            </div>
            <div>
              <label className="label-academic">Subject</label>
              <input
                className="input-academic"
                value={ttSubject}
                onChange={(e) => setTtSubject(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={() =>
                createTimetableMutation.mutate({
                  day: ttDay,
                  period: timetable.length + 1,
                  timeSlot: ttSlot,
                  subject: ttSubject,
                  teacherName: teachers[0]?.fullName ?? 'Faculty',
                  className: ttClass,
                  room: 'Room 204',
                })
              }
              className="btn-primary"
            >
              Add Period
            </button>
          </div>
          <DataTable data={timetable} columns={ttCols} keyExtractor={(r) => r.id} />
        </div>
      )}

      {subTab === 'homework' && (
        <DataTable data={homework} columns={hwCols} keyExtractor={(r) => r.id} />
      )}
    </div>
  );
};
