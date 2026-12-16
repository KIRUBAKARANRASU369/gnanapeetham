export function formatDate(isoDate: string): string {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    SUPER_ADMIN: 'Super Administrator',
    SCHOOL_ADMIN: 'School Administrator',
    PRINCIPAL: 'Principal',
    VICE_PRINCIPAL: 'Vice Principal',
    TEACHER: 'Faculty / Teacher',
    ACCOUNTANT: 'Accountant',
    OFFICE_STAFF: 'Office Staff',
    ADMINISTRATIVE_STAFF: 'Administrative Staff',
    SECURITY_STAFF: 'Security Staff',
    TRANSPORT_STAFF: 'Transport Staff',
    LIBRARY_STAFF: 'Library Staff',
    LABORATORY_STAFF: 'Laboratory Staff',
    MAINTENANCE_STAFF: 'Maintenance Staff',
    HOUSEKEEPING_STAFF: 'Housekeeping Staff',
    OTHER_SUPPORT_STAFF: 'Other Support Staff',
    STUDENT: 'Student',
    PARENT: 'Parent / Guardian',
    GUEST: 'Guest',
  };
  return labels[role] ?? role;
}
