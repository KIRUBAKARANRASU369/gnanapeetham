import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, ClipboardCheck, FileText, GraduationCap, Users } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAdminOverview, useLeaveRequests } from '@/hooks/usePortalData';
import { useCirculars } from '@/hooks/usePublicContent';
import { portalService } from '@/services/portalService';
import { formatDate } from '@/utils/formatters';

export const PrincipalOverviewPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: stats, isLoading } = useAdminOverview();
  const { data: circulars = [] } = useCirculars();
  const { data: leaveRequests = [] } = useLeaveRequests();

  const leaveMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'APPROVED' | 'REJECTED' }) =>
      portalService.updateLeaveStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'leave-requests'] });
    },
  });

  if (isLoading || !stats) {
    return <LoadingSpinner label="Loading Principal's executive dashboard..." />;
  }

  return (
    <div className="space-y-8">
      <div>
        <span className="badge-gold">Principal’s Office</span>
        <h2 className="mt-2 font-serif text-2xl font-bold text-navy">
          Institutional Academic & Pastoral Overview
        </h2>
        <p className="mt-1 text-sm text-charcoal-500">
          Monitor academic standards, attendance consistency, faculty leave status, and circulars.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Enrolled Students"
          value={stats.totalStudents}
          icon={<GraduationCap className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          label="Faculty Strength"
          value={stats.totalTeachers}
          icon={<Users className="h-5 w-5" />}
          accent="forest"
        />
        <StatCard
          label="Attendance Standing"
          value={`${stats.attendanceRate}%`}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Active Circulars"
          value={circulars.length}
          icon={<FileText className="h-5 w-5" />}
          accent="navy"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card-academic p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-gold-700" />
            <h3 className="font-serif text-lg font-semibold text-navy">
              School-Wide Attendance Trajectory
            </h3>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthlyAttendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[85, 100]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#263C32"
                  fill="#C5A15A"
                  fillOpacity={0.28}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5">
          <NotificationPanel compact />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">Recent Official Circulars</h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {circulars.map((c) => (
              <li key={c.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge-navy">{c.referenceNo}</span>
                  <span className="text-xs text-charcoal-400">{formatDate(c.publishedAt)}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-navy">{c.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">Faculty Leave Requests</h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {leaveRequests.map((lv) => (
              <li key={lv.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-navy">{lv.requesterName}</p>
                  <div className="flex items-center gap-2">
                    <span className="badge-forest">{lv.status}</span>
                    {lv.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          onClick={() => leaveMutation.mutate({ id: lv.id, status: 'APPROVED' })}
                          className="rounded bg-forest px-2 py-0.5 font-heading text-[11px] font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => leaveMutation.mutate({ id: lv.id, status: 'REJECTED' })}
                          className="rounded bg-red-700 px-2 py-0.5 font-heading text-[11px] font-semibold text-white"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <p className="mt-1 text-xs text-charcoal-500">
                  {formatDate(lv.fromDate)} to {formatDate(lv.toDate)} — {lv.reason}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
