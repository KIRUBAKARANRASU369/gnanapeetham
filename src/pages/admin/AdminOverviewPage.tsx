import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Building2,
  Calendar,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Users,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { NotificationPanel } from '@/components/common/NotificationPanel';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAdminOverview, useAdmissionEnquiries } from '@/hooks/usePortalData';
import { useEvents, useNews } from '@/hooks/usePublicContent';
import { formatDate } from '@/utils/formatters';

export const AdminOverviewPage: React.FC = () => {
  const { data: stats, isLoading } = useAdminOverview();
  const { data: enquiries = [] } = useAdmissionEnquiries();
  const { data: eventsRes } = useEvents({ pageSize: 3 });
  const { data: newsRes } = useNews({ pageSize: 3 });

  if (isLoading || !stats) {
    return <LoadingSpinner label="Loading administrative overview..." />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy">
          School Administration Overview
        </h2>
        <p className="mt-1 text-sm text-charcoal-500">
          Real-time institutional metrics, attendance overview, admission pipeline, and official
          notices.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Total Students"
          value={stats.totalStudents}
          sublabel="Enrolled across wings"
          icon={<GraduationCap className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          label="Total Teachers"
          value={stats.totalTeachers}
          sublabel="Active faculty members"
          icon={<Users className="h-5 w-5" />}
          accent="forest"
        />
        <StatCard
          label="Total Classes"
          value={stats.totalClasses}
          sublabel="Active sections"
          icon={<Building2 className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Attendance Rate"
          value={`${stats.attendanceRate}%`}
          sublabel="Current month average"
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="forest"
        />
        <StatCard
          label="Admission Enquiries"
          value={stats.pendingAdmissions}
          sublabel="Awaiting review"
          icon={<FileSpreadsheet className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">
            Monthly Attendance Overview (%)
          </h3>
          <p className="mt-0.5 text-xs text-charcoal-400">
            School-wide student attendance trend
          </p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthlyAttendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[85, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#142B49"
                  fill="#C5A15A"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-academic p-6">
          <h3 className="font-serif text-lg font-semibold text-navy">
            Admissions Pipeline Overview
          </h3>
          <p className="mt-0.5 text-xs text-charcoal-400">
            Distribution of current session enquiries
          </p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.admissionFunnel}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#263C32" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Enquiries */}
        <div className="card-academic p-5">
          <h3 className="font-serif text-lg font-semibold text-navy">
            Recent Admission Enquiries
          </h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {enquiries.slice(0, 4).map((enq) => (
              <li key={enq.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-navy">{enq.studentName}</p>
                  <span className="badge-gold">{enq.status}</span>
                </div>
                <p className="mt-0.5 text-xs text-charcoal-500">
                  {enq.applyingForStage} • Parent: {enq.parentName}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Upcoming Events & Announcements */}
        <div className="card-academic p-5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gold-700" />
            <h3 className="font-serif text-lg font-semibold text-navy">
              Upcoming Events & News
            </h3>
          </div>
          <ul className="mt-4 divide-y divide-navy/10">
            {(eventsRes?.items ?? []).map((evt) => (
              <li key={evt.id} className="py-3 first:pt-0">
                <p className="text-sm font-semibold text-navy">{evt.title}</p>
                <p className="mt-0.5 text-xs text-gold-700">
                  {formatDate(evt.date)} • {evt.venue}
                </p>
              </li>
            ))}
            {(newsRes?.items ?? []).slice(0, 2).map((n) => (
              <li key={n.id} className="py-3 last:pb-0">
                <span className="badge-navy">{n.category}</span>
                <p className="mt-1 text-sm font-medium text-navy">{n.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <NotificationPanel compact />
      </div>
    </div>
  );
};
