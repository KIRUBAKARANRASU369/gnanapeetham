import { useQuery } from '@tanstack/react-query';
import { portalService } from '@/services/portalService';

export function useAdminOverview() {
  return useQuery({
    queryKey: ['portal', 'admin-overview'],
    queryFn: portalService.getAdminOverview,
  });
}

export function useStudents(classSectionId?: string) {
  return useQuery({
    queryKey: ['portal', 'students', classSectionId],
    queryFn: () => portalService.getStudents(classSectionId),
  });
}

export function useTeachers() {
  return useQuery({
    queryKey: ['portal', 'teachers'],
    queryFn: portalService.getTeachers,
  });
}

export function useParents() {
  return useQuery({
    queryKey: ['portal', 'parents'],
    queryFn: portalService.getParents,
  });
}

export function useParentLinkedStudents(parentId: string | undefined) {
  return useQuery({
    queryKey: ['portal', 'parent-children', parentId],
    queryFn: () => portalService.getParentLinkedStudents(parentId ?? ''),
    enabled: Boolean(parentId),
  });
}

export function useClasses() {
  return useQuery({
    queryKey: ['portal', 'classes'],
    queryFn: portalService.getClasses,
  });
}

export function useSubjects() {
  return useQuery({
    queryKey: ['portal', 'subjects'],
    queryFn: portalService.getSubjects,
  });
}

export function useAttendance(params?: { studentId?: string; classSectionId?: string }) {
  return useQuery({
    queryKey: ['portal', 'attendance', params],
    queryFn: () => portalService.getAttendance(params),
  });
}

export function useHomework(classSectionId?: string) {
  return useQuery({
    queryKey: ['portal', 'homework', classSectionId],
    queryFn: () => portalService.getHomework(classSectionId),
  });
}

export function useExams() {
  return useQuery({
    queryKey: ['portal', 'exams'],
    queryFn: portalService.getExams,
  });
}

export function useExamResults(studentId?: string) {
  return useQuery({
    queryKey: ['portal', 'exam-results', studentId],
    queryFn: () => portalService.getExamResults(studentId),
  });
}

export function useTimetable(className?: string) {
  return useQuery({
    queryKey: ['portal', 'timetable', className],
    queryFn: () => portalService.getTimetable(className),
  });
}

export function useAdmissionEnquiries() {
  return useQuery({
    queryKey: ['portal', 'admission-enquiries'],
    queryFn: portalService.getAdmissionEnquiries,
  });
}

export function useFees(studentId?: string) {
  return useQuery({
    queryKey: ['portal', 'fees', studentId],
    queryFn: () => portalService.getFees(studentId),
  });
}

export function useLeaveRequests() {
  return useQuery({
    queryKey: ['portal', 'leave-requests'],
    queryFn: portalService.getLeaveRequests,
  });
}

export function useLearningResources() {
  return useQuery({
    queryKey: ['portal', 'learning-resources'],
    queryFn: portalService.getLearningResources,
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ['portal', 'notifications'],
    queryFn: portalService.getNotifications,
  });
}

export function useSystemUsers() {
  return useQuery({
    queryKey: ['portal', 'system-users'],
    queryFn: portalService.getSystemUsers,
  });
}

export function useContactEnquiries() {
  return useQuery({
    queryKey: ['portal', 'contact-enquiries'],
    queryFn: portalService.getContactEnquiries,
  });
}

export function useParentMessages(parentId?: string) {
  return useQuery({
    queryKey: ['portal', 'parent-messages', parentId],
    queryFn: () => portalService.getParentMessages(parentId),
  });
}
