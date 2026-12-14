import type {
  AdmissionEnquiryRecord,
  AdminOverviewStats,
  AttendanceRecord,
  AuthUser,
  CircularItem,
  ClassSectionRecord,
  ContactEnquiryRecord,
  ExamRecord,
  ExamResultRecord,
  FeeInvoiceRecord,
  HomeworkRecord,
  LearningResource,
  LeaveRequestRecord,
  NotificationItem,
  ParentMessageRecord,
  ParentRecord,
  StudentRecord,
  SubjectRecord,
  TeacherRecord,
  TimetableEntry,
  UserRole,
} from '@/types';
import { apiClient, IS_MOCK_API_ENABLED } from './apiClient';
import { mockAdminOverview } from './mockData';
import { getMockDb, persistMockDb } from './mockStore';

const wait = (ms = 150) => new Promise((r) => setTimeout(r, ms));

export const portalService = {
  async getAdminOverview(): Promise<AdminOverviewStats> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      return {
        ...mockAdminOverview,
        totalStudents: db.students.length > 4 ? db.students.length : mockAdminOverview.totalStudents,
        totalTeachers: db.teachers.length > 2 ? db.teachers.length : mockAdminOverview.totalTeachers,
        totalClasses: db.classes.length > 2 ? db.classes.length : mockAdminOverview.totalClasses,
        pendingAdmissions: db.admissionEnquiries.filter(
          (a) => a.status === 'NEW' || a.status === 'UNDER_REVIEW'
        ).length,
      };
    }
    const { data } = await apiClient.get<AdminOverviewStats>('/admin/overview');
    return data;
  },

  async getStudents(classSectionId?: string): Promise<StudentRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().students;
      return classSectionId
        ? list.filter((s) => s.classSectionId === classSectionId)
        : [...list];
    }
    const { data } = await apiClient.get<StudentRecord[]>('/students', {
      params: { classSectionId },
    });
    return data;
  },

  async createStudent(
    payload: Omit<StudentRecord, 'id' | 'attendancePercentage' | 'status'>
  ): Promise<StudentRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: StudentRecord = {
        ...payload,
        id: `stu-${Date.now()}`,
        attendancePercentage: 100,
        status: 'ACTIVE',
      };
      db.students.unshift(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<StudentRecord>('/students', payload);
    return data;
  },

  async getTeachers(): Promise<TeacherRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().teachers];
    }
    const { data } = await apiClient.get<TeacherRecord[]>('/teachers');
    return data;
  },

  async createTeacher(payload: Omit<TeacherRecord, 'id' | 'status'>): Promise<TeacherRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: TeacherRecord = { ...payload, id: `tch-${Date.now()}`, status: 'ACTIVE' };
      db.teachers.unshift(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<TeacherRecord>('/teachers', payload);
    return data;
  },

  async getParents(): Promise<ParentRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().parents];
    }
    const { data } = await apiClient.get<ParentRecord[]>('/parents');
    return data;
  },

  async getParentLinkedStudents(parentId: string): Promise<StudentRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return getMockDb().students.filter((s) => s.parentId === parentId);
    }
    const { data } = await apiClient.get<StudentRecord[]>('/parents/me/children');
    return data;
  },

  async getClasses(): Promise<ClassSectionRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().classes];
    }
    const { data } = await apiClient.get<ClassSectionRecord[]>('/academics/classes');
    return data;
  },

  async createClass(payload: Omit<ClassSectionRecord, 'id'>): Promise<ClassSectionRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: ClassSectionRecord = { ...payload, id: `cls-${Date.now()}` };
      db.classes.push(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<ClassSectionRecord>('/academics/classes', payload);
    return data;
  },

  async getSubjects(): Promise<SubjectRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().subjects];
    }
    const { data } = await apiClient.get<SubjectRecord[]>('/academics/subjects');
    return data;
  },

  async createSubject(payload: Omit<SubjectRecord, 'id'>): Promise<SubjectRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: SubjectRecord = { ...payload, id: `sub-${Date.now()}` };
      db.subjects.push(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<SubjectRecord>('/academics/subjects', payload);
    return data;
  },

  async getAttendance(params?: { studentId?: string; classSectionId?: string }): Promise<AttendanceRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      let rows = [...getMockDb().attendance];
      if (params?.studentId) rows = rows.filter((a) => a.studentId === params.studentId);
      if (params?.classSectionId) rows = rows.filter((a) => a.classSectionId === params.classSectionId);
      return rows;
    }
    const { data } = await apiClient.get<AttendanceRecord[]>('/attendance', { params });
    return data;
  },

  async markAttendance(entries: Omit<AttendanceRecord, 'id'>[]): Promise<AttendanceRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const saved = entries.map((e, idx) => ({ ...e, id: `att-${Date.now()}-${idx}` }));
      db.attendance.unshift(...saved);
      persistMockDb();
      return saved;
    }
    const { data } = await apiClient.post<AttendanceRecord[]>('/attendance/bulk', { entries });
    return data;
  },

  async getHomework(classSectionId?: string): Promise<HomeworkRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().homework;
      return classSectionId
        ? list.filter((h) => h.classSectionId === classSectionId)
        : [...list];
    }
    const { data } = await apiClient.get<HomeworkRecord[]>('/homework', {
      params: { classSectionId },
    });
    return data;
  },

  async createHomework(payload: Omit<HomeworkRecord, 'id'>): Promise<HomeworkRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const hw: HomeworkRecord = { ...payload, id: `hw-${Date.now()}`, submissionStatus: 'PENDING' };
      db.homework.unshift(hw);
      persistMockDb();
      return hw;
    }
    const { data } = await apiClient.post<HomeworkRecord>('/homework', payload);
    return data;
  },

  async submitHomework(id: string): Promise<HomeworkRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.homework.find((h) => h.id === id);
      if (!target) throw new Error('Homework not found');
      target.submissionStatus = 'SUBMITTED';
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.post<HomeworkRecord>(`/homework/${id}/submit`);
    return data;
  },

  async getExams(): Promise<ExamRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().exams];
    }
    const { data } = await apiClient.get<ExamRecord[]>('/exams');
    return data;
  },

  async createExam(payload: Omit<ExamRecord, 'id'>): Promise<ExamRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: ExamRecord = { ...payload, id: `exm-${Date.now()}` };
      db.exams.unshift(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<ExamRecord>('/exams', payload);
    return data;
  },

  async getExamResults(studentId?: string): Promise<ExamResultRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().examResults;
      return studentId ? list.filter((r) => r.studentId === studentId) : [...list];
    }
    const { data } = await apiClient.get<ExamResultRecord[]>('/exams/results', {
      params: { studentId },
    });
    return data;
  },

  async recordExamResult(payload: Omit<ExamResultRecord, 'id'>): Promise<ExamResultRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const res: ExamResultRecord = { ...payload, id: `res-${Date.now()}` };
      db.examResults.unshift(res);
      persistMockDb();
      return res;
    }
    const { data } = await apiClient.post<ExamResultRecord>('/exams/results', payload);
    return data;
  },

  async getTimetable(className?: string): Promise<TimetableEntry[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().timetable;
      return className ? list.filter((t) => t.className === className) : [...list];
    }
    const { data } = await apiClient.get<TimetableEntry[]>('/timetable', { params: { className } });
    return data;
  },

  async createTimetableEntry(payload: Omit<TimetableEntry, 'id'>): Promise<TimetableEntry> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: TimetableEntry = { ...payload, id: `tt-${Date.now()}` };
      db.timetable.push(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<TimetableEntry>('/timetable', payload);
    return data;
  },

  async getAdmissionEnquiries(): Promise<AdmissionEnquiryRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().admissionEnquiries];
    }
    const { data } = await apiClient.get<AdmissionEnquiryRecord[]>('/admissions/enquiries');
    return data;
  },

  async updateAdmissionStatus(
    id: string,
    status: AdmissionEnquiryRecord['status'],
    remarks?: string
  ): Promise<AdmissionEnquiryRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.admissionEnquiries.find((a) => a.id === id);
      if (!target) throw new Error('Admission record not found');
      target.status = status;
      if (remarks !== undefined) target.remarks = remarks;
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.patch<AdmissionEnquiryRecord>(
      `/admissions/enquiries/${id}`,
      { status, remarks }
    );
    return data;
  },

  async getContactEnquiries(): Promise<ContactEnquiryRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().contactEnquiries];
    }
    const { data } = await apiClient.get<ContactEnquiryRecord[]>('/contact/enquiries');
    return data;
  },

  async toggleContactStatus(id: string): Promise<ContactEnquiryRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.contactEnquiries.find((c) => c.id === id);
      if (!target) throw new Error('Contact message not found');
      target.status = target.status === 'OPEN' ? 'RESOLVED' : 'OPEN';
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.patch<ContactEnquiryRecord>(`/contact/enquiries/${id}/toggle`);
    return data;
  },

  async getFees(studentId?: string): Promise<FeeInvoiceRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().fees;
      return studentId ? list.filter((f) => f.studentId === studentId) : [...list];
    }
    const { data } = await apiClient.get<FeeInvoiceRecord[]>('/fees/invoices', {
      params: { studentId },
    });
    return data;
  },

  async createFeeInvoice(payload: Omit<FeeInvoiceRecord, 'id'>): Promise<FeeInvoiceRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: FeeInvoiceRecord = { ...payload, id: `fee-${Date.now()}` };
      db.fees.unshift(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<FeeInvoiceRecord>('/fees/invoices', payload);
    return data;
  },

  async markFeePaid(invoiceId: string): Promise<FeeInvoiceRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const inv = db.fees.find((f) => f.id === invoiceId);
      if (!inv) throw new Error('Invoice not found');
      inv.amountPaid = inv.amountDue;
      inv.status = 'PAID';
      inv.paidDate = new Date().toISOString().slice(0, 10);
      persistMockDb();
      return { ...inv };
    }
    const { data } = await apiClient.post<FeeInvoiceRecord>(`/fees/invoices/${invoiceId}/pay`);
    return data;
  },

  async createCircular(payload: Omit<CircularItem, 'id'>): Promise<CircularItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const cir: CircularItem = { ...payload, id: `cir-${Date.now()}` };
      db.circulars.unshift(cir);
      db.notifications.unshift({
        id: `not-${Date.now()}`,
        title: `Circular ${cir.referenceNo}`,
        message: cir.title,
        category: 'Circular',
        createdAt: new Date().toISOString(),
        isRead: false,
      });
      persistMockDb();
      return cir;
    }
    const { data } = await apiClient.post<CircularItem>('/circulars', payload);
    return data;
  },

  async getLeaveRequests(): Promise<LeaveRequestRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().leaveRequests];
    }
    const { data } = await apiClient.get<LeaveRequestRecord[]>('/leave-requests');
    return data;
  },

  async submitLeaveRequest(
    payload: Omit<LeaveRequestRecord, 'id' | 'status'>
  ): Promise<LeaveRequestRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const req: LeaveRequestRecord = { ...payload, id: `lv-${Date.now()}`, status: 'PENDING' };
      db.leaveRequests.unshift(req);
      persistMockDb();
      return req;
    }
    const { data } = await apiClient.post<LeaveRequestRecord>('/leave-requests', payload);
    return data;
  },

  async updateLeaveStatus(
    id: string,
    status: LeaveRequestRecord['status']
  ): Promise<LeaveRequestRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.leaveRequests.find((l) => l.id === id);
      if (!target) throw new Error('Leave request not found');
      target.status = status;
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.patch<LeaveRequestRecord>(`/leave-requests/${id}`, { status });
    return data;
  },

  async getLearningResources(): Promise<LearningResource[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().learningResources];
    }
    const { data } = await apiClient.get<LearningResource[]>('/resources');
    return data;
  },

  async getNotifications(): Promise<NotificationItem[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().notifications];
    }
    const { data } = await apiClient.get<NotificationItem[]>('/notifications');
    return data;
  },

  async markNotificationRead(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      const db = getMockDb();
      const target = db.notifications.find((n) => n.id === id);
      if (target) target.isRead = true;
      persistMockDb();
      return;
    }
    await apiClient.patch(`/notifications/${id}/read`);
  },

  async getSystemUsers(): Promise<AuthUser[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return getMockDb().users.map(({ password: _p, ...u }) => u);
    }
    const { data } = await apiClient.get<AuthUser[]>('/users');
    return data;
  },

  async updateUserRole(userId: string, role: UserRole): Promise<AuthUser> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.users.find((u) => u.id === userId);
      if (!target) throw new Error('User not found');
      target.role = role;
      persistMockDb();
      const { password: _p, ...safe } = target;
      return safe;
    }
    const { data } = await apiClient.patch<AuthUser>(`/users/${userId}/role`, { role });
    return data;
  },

  async getParentMessages(parentId?: string): Promise<ParentMessageRecord[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const list = getMockDb().parentMessages;
      return parentId ? list.filter((m) => m.parentId === parentId) : [...list];
    }
    const { data } = await apiClient.get<ParentMessageRecord[]>('/communications/parent-messages', {
      params: { parentId },
    });
    return data;
  },

  async sendParentMessage(
    payload: Omit<ParentMessageRecord, 'id' | 'sentAt' | 'status'>
  ): Promise<ParentMessageRecord> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const rec: ParentMessageRecord = {
        ...payload,
        id: `msg-${Date.now()}`,
        sentAt: new Date().toISOString(),
        status: 'SENT',
      };
      db.parentMessages.unshift(rec);
      persistMockDb();
      return rec;
    }
    const { data } = await apiClient.post<ParentMessageRecord>(
      '/communications/parent-messages',
      payload
    );
    return data;
  },
};
