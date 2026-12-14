import type { UserRole } from '@/types';

/**
 * Frontend role helper utilities for navigation and route gating.
 * NOTE: Backend FastAPI authorization MUST independently enforce all permissions on every API endpoint.
 */

export const ROLE_HOME_ROUTE: Record<UserRole, string> = {
  SUPER_ADMIN: '/admin',
  SCHOOL_ADMIN: '/admin',
  PRINCIPAL: '/principal',
  TEACHER: '/teacher',
  STUDENT: '/student',
  PARENT: '/parent',
  GUEST: '/',
};

export const ADMIN_ROLES: UserRole[] = ['SUPER_ADMIN', 'SCHOOL_ADMIN'];
export const LEADERSHIP_ROLES: UserRole[] = ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'];

export function isRoleAllowed(userRole: UserRole | undefined, allowedRoles: UserRole[]): boolean {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
}

export function getDashboardEntryPath(role: UserRole | undefined): string {
  if (!role) return '/login';
  return ROLE_HOME_ROUTE[role] ?? '/';
}
