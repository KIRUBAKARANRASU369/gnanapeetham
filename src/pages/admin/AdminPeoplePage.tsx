import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, X } from 'lucide-react';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useParents, useStudents, useSystemUsers, useTeachers } from '@/hooks/usePortalData';
import { portalService } from '@/services/portalService';
import type { AuthUser, ParentRecord, StudentRecord, TeacherRecord, UserRole } from '@/types';
import { getRoleLabel } from '@/utils/formatters';

interface AdminPeoplePageProps {
  section: 'students' | 'teachers' | 'parents' | 'users';
}

const studentSchema = z.object({
  admissionNo: z.string().min(3, 'Admission number required'),
  fullName: z.string().min(2, 'Student full name required'),
  className: z.string().min(2, 'Class required'),
  sectionName: z.string().min(1, 'Section required'),
  rollNumber: z.coerce.number().min(1),
  parentName: z.string().min(2, 'Parent name required'),
  parentPhone: z.string().min(10, 'Valid phone required'),
  gender: z.enum(['Male', 'Female', 'Other']),
  dateOfBirth: z.string().min(1, 'Date of birth required'),
});

const teacherSchema = z.object({
  employeeCode: z.string().min(3, 'Employee code required'),
  fullName: z.string().min(2, 'Faculty full name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
  department: z.string().min(2, 'Department required'),
  qualification: z.string().min(2, 'Qualification required'),
  subjectsText: z.string().min(2, 'Enter at least one subject'),
  assignedClassesText: z.string().min(2, 'Enter assigned classes'),
});

export const AdminPeoplePage: React.FC<AdminPeoplePageProps> = ({ section }) => {
  const queryClient = useQueryClient();
  const [showAddModal, setShowAddModal] = useState(false);

  const { data: students = [], isLoading: stuLoading } = useStudents();
  const { data: teachers = [], isLoading: tchLoading } = useTeachers();
  const { data: parents = [], isLoading: parLoading } = useParents();
  const { data: users = [], isLoading: usrLoading } = useSystemUsers();

  const createStudentMutation = useMutation({
    mutationFn: portalService.createStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'students'] });
      setShowAddModal(false);
    },
  });

  const createTeacherMutation = useMutation({
    mutationFn: portalService.createTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'teachers'] });
      setShowAddModal(false);
    },
  });

  const updateUserRoleMutation = useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: UserRole }) =>
      portalService.updateUserRole(userId, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'system-users'] });
    },
  });

  const studentForm = useForm<z.infer<typeof studentSchema>>({
    resolver: zodResolver(studentSchema),
    defaultValues: { gender: 'Male', sectionName: 'A', className: 'Class VIII', rollNumber: 1 },
  });

  const teacherForm = useForm<z.infer<typeof teacherSchema>>({
    resolver: zodResolver(teacherSchema),
  });

  if (
    (section === 'students' && stuLoading) ||
    (section === 'teachers' && tchLoading) ||
    (section === 'parents' && parLoading) ||
    (section === 'users' && usrLoading)
  ) {
    return <LoadingSpinner label={`Loading ${section}...`} />;
  }

  const studentCols: DataTableColumn<StudentRecord>[] = [
    { key: 'adm', header: 'Admission No.', render: (r) => <span className="font-semibold text-navy">{r.admissionNo}</span> },
    { key: 'name', header: 'Student Name', render: (r) => r.fullName },
    { key: 'class', header: 'Class / Sec', render: (r) => `${r.className} - ${r.sectionName}` },
    { key: 'roll', header: 'Roll No.', render: (r) => r.rollNumber },
    { key: 'parent', header: 'Parent / Contact', render: (r) => `${r.parentName} (${r.parentPhone})` },
    { key: 'att', header: 'Attendance', render: (r) => <span className="badge-forest">{r.attendancePercentage}%</span> },
  ];

  const teacherCols: DataTableColumn<TeacherRecord>[] = [
    { key: 'code', header: 'Code', render: (r) => <span className="font-semibold text-navy">{r.employeeCode}</span> },
    { key: 'name', header: 'Faculty Name', render: (r) => r.fullName },
    { key: 'dept', header: 'Department', render: (r) => r.department },
    { key: 'qual', header: 'Qualification', render: (r) => r.qualification },
    { key: 'sub', header: 'Subjects', render: (r) => r.subjects.join(', ') },
    { key: 'status', header: 'Status', render: (r) => <span className="badge-forest">{r.status}</span> },
  ];

  const parentCols: DataTableColumn<ParentRecord>[] = [
    { key: 'name', header: 'Parent / Guardian', render: (r) => <span className="font-semibold text-navy">{r.fullName}</span> },
    { key: 'email', header: 'Email', render: (r) => r.email },
    { key: 'phone', header: 'Phone', render: (r) => r.phone },
    {
      key: 'children',
      header: 'Linked Children',
      render: (r) => r.linkedStudents.map((s) => `${s.fullName} (${s.className})`).join(', '),
    },
  ];

  const userCols: DataTableColumn<AuthUser>[] = [
    { key: 'name', header: 'User Name', render: (r) => <span className="font-semibold text-navy">{r.fullName}</span> },
    { key: 'email', header: 'Institutional Email', render: (r) => r.email },
    {
      key: 'role',
      header: 'Assigned Role',
      render: (r) => (
        <select
          value={r.role}
          onChange={(e) =>
            updateUserRoleMutation.mutate({
              userId: r.id,
              role: e.target.value as UserRole,
            })
          }
          className="input-academic py-1.5 text-xs"
          aria-label={`Role for ${r.fullName}`}
        >
          {(['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT'] as const).map(
            (role) => (
              <option key={role} value={role}>
                {getRoleLabel(role)}
              </option>
            )
          )}
        </select>
      ),
    },
    { key: 'desig', header: 'Designation', render: (r) => r.designation || '—' },
  ];

  const titles = {
    students: { title: 'Student Management', sub: 'Enrolled student directory, section allocation, and attendance standing.' },
    teachers: { title: 'Teacher & Faculty Management', sub: 'Faculty roster, qualifications, and assigned classes.' },
    parents: { title: 'Parent & Guardian Directory', sub: 'Verified guardian accounts and linked student profiles.' },
    users: { title: 'User & Role Management', sub: 'RBAC role assignments enforced by backend API permissions.' },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">{titles[section].title}</h2>
          <p className="mt-1 text-sm text-charcoal-500">{titles[section].sub}</p>
        </div>
        {(section === 'students' || section === 'teachers') && (
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" />
            Add {section === 'students' ? 'Student' : 'Faculty'}
          </button>
        )}
      </div>

      {section === 'students' && (
        <DataTable
          data={students}
          columns={studentCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.admissionNo} ${r.fullName} ${r.className} ${r.parentName}`}
          searchPlaceholder="Search by student name, admission no, or parent..."
        />
      )}

      {section === 'teachers' && (
        <DataTable
          data={teachers}
          columns={teacherCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.employeeCode} ${r.fullName} ${r.department}`}
          searchPlaceholder="Search faculty..."
        />
      )}

      {section === 'parents' && (
        <DataTable
          data={parents}
          columns={parentCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.fullName} ${r.email} ${r.phone}`}
          searchPlaceholder="Search parents..."
        />
      )}

      {section === 'users' && (
        <DataTable
          data={users}
          columns={userCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.fullName} ${r.email} ${r.role}`}
          searchPlaceholder="Search users or roles..."
        />
      )}

      {/* Add Student / Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/70 p-4 backdrop-blur-sm">
          <div className="card-academic max-h-[90vh] w-full max-w-xl overflow-y-auto p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-navy">
                {section === 'students' ? 'Register New Student' : 'Add Faculty Member'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded p-1 text-charcoal-400 hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {section === 'students' ? (
              <form
                onSubmit={studentForm.handleSubmit((v) =>
                  createStudentMutation.mutate({
                    ...v,
                    classSectionId: 'cls-8a',
                    parentId: 'usr-parent-1',
                  })
                )}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="label-academic">Admission No.</label>
                  <input className="input-academic" placeholder="SRKM-2026-010" {...studentForm.register('admissionNo')} />
                </div>
                <div>
                  <label className="label-academic">Full Name</label>
                  <input className="input-academic" {...studentForm.register('fullName')} />
                </div>
                <div>
                  <label className="label-academic">Class</label>
                  <input className="input-academic" {...studentForm.register('className')} />
                </div>
                <div>
                  <label className="label-academic">Section</label>
                  <input className="input-academic" {...studentForm.register('sectionName')} />
                </div>
                <div>
                  <label className="label-academic">Roll Number</label>
                  <input type="number" className="input-academic" {...studentForm.register('rollNumber')} />
                </div>
                <div>
                  <label className="label-academic">Date of Birth</label>
                  <input type="date" className="input-academic" {...studentForm.register('dateOfBirth')} />
                </div>
                <div>
                  <label className="label-academic">Gender</label>
                  <select className="input-academic" {...studentForm.register('gender')}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="label-academic">Parent Name</label>
                  <input className="input-academic" {...studentForm.register('parentName')} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-academic">Parent Phone</label>
                  <input className="input-academic" {...studentForm.register('parentPhone')} />
                </div>
                <div className="flex justify-end gap-2 sm:col-span-2">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline-navy">
                    Cancel
                  </button>
                  <button type="submit" disabled={createStudentMutation.isPending} className="btn-primary">
                    Save Student
                  </button>
                </div>
              </form>
            ) : (
              <form
                onSubmit={teacherForm.handleSubmit((v) =>
                  createTeacherMutation.mutate({
                    employeeCode: v.employeeCode,
                    fullName: v.fullName,
                    email: v.email,
                    phone: v.phone,
                    department: v.department,
                    qualification: v.qualification,
                    subjects: v.subjectsText.split(',').map((s) => s.trim()),
                    assignedClasses: v.assignedClassesText.split(',').map((s) => s.trim()),
                  })
                )}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="label-academic">Employee Code</label>
                  <input className="input-academic" placeholder="FAC-105" {...teacherForm.register('employeeCode')} />
                </div>
                <div>
                  <label className="label-academic">Full Name</label>
                  <input className="input-academic" {...teacherForm.register('fullName')} />
                </div>
                <div>
                  <label className="label-academic">Email</label>
                  <input type="email" className="input-academic" {...teacherForm.register('email')} />
                </div>
                <div>
                  <label className="label-academic">Phone</label>
                  <input className="input-academic" {...teacherForm.register('phone')} />
                </div>
                <div>
                  <label className="label-academic">Department</label>
                  <input className="input-academic" {...teacherForm.register('department')} />
                </div>
                <div>
                  <label className="label-academic">Qualification</label>
                  <input className="input-academic" {...teacherForm.register('qualification')} />
                </div>
                <div>
                  <label className="label-academic">Subjects (comma-separated)</label>
                  <input className="input-academic" placeholder="Mathematics, Physics" {...teacherForm.register('subjectsText')} />
                </div>
                <div>
                  <label className="label-academic">Classes (comma-separated)</label>
                  <input className="input-academic" placeholder="Class VIII - A" {...teacherForm.register('assignedClassesText')} />
                </div>
                <div className="flex justify-end gap-2 sm:col-span-2">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline-navy">
                    Cancel
                  </button>
                  <button type="submit" disabled={createTeacherMutation.isPending} className="btn-primary">
                    Save Faculty
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
