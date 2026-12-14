import React, { useEffect, useState } from 'react';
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
import { CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import { DataTable, type DataTableColumn } from '@/components/common/DataTable';
import {
  useAdminOverview,
  useAdmissionEnquiries,
  useContactEnquiries,
  useFees,
  useStudents,
} from '@/hooks/usePortalData';
import { useHomeContent } from '@/hooks/usePublicContent';
import { portalService } from '@/services/portalService';
import { cmsService } from '@/services/cmsService';
import { resetMockDb } from '@/services/mockStore';
import { IS_MOCK_API_ENABLED } from '@/services/apiClient';
import type { AdmissionEnquiryRecord, ContactEnquiryRecord, FeeInvoiceRecord } from '@/types';
import { formatCurrencyINR, formatDate } from '@/utils/formatters';

interface AdminOperationsPageProps {
  section: 'admissions' | 'fees' | 'reports' | 'settings';
}

export const AdminOperationsPage: React.FC<AdminOperationsPageProps> = ({ section }) => {
  const queryClient = useQueryClient();
  const { data: enquiries = [] } = useAdmissionEnquiries();
  const { data: contactEnquiries = [] } = useContactEnquiries();
  const { data: fees = [] } = useFees();
  const { data: students = [] } = useStudents();
  const { data: overview } = useAdminOverview();
  const { data: cms } = useHomeContent();

  const [admTab, setAdmTab] = useState<'admissions' | 'contact'>('admissions');
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [academicYear, setAcademicYear] = useState('2026-2027');
  const [affiliationLabel, setAffiliationLabel] = useState('');

  // New fee invoice state
  const [feeStudentId, setFeeStudentId] = useState('');
  const [feeTerm, setFeeTerm] = useState('Term II Activity & Lab Fee (2026-27)');
  const [feeAmount, setFeeAmount] = useState('12000');
  const [feeDueDate, setFeeDueDate] = useState('2027-01-15');

  useEffect(() => {
    if (cms) {
      setAffiliationLabel(cms.contact.affiliationLabel);
    }
  }, [cms]);

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: AdmissionEnquiryRecord['status'] }) =>
      portalService.updateAdmissionStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'admission-enquiries'] });
      queryClient.invalidateQueries({ queryKey: ['portal', 'admin-overview'] });
    },
  });

  const toggleContactMutation = useMutation({
    mutationFn: portalService.toggleContactStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'contact-enquiries'] });
    },
  });

  const createFeeMutation = useMutation({
    mutationFn: portalService.createFeeInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'fees'] });
    },
  });

  const payFeeMutation = useMutation({
    mutationFn: portalService.markFeePaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'fees'] });
    },
  });

  const saveSettingsMutation = useMutation({
    mutationFn: async () => {
      if (!cms) return;
      await cmsService.updateHomeContent({
        contact: {
          ...cms.contact,
          affiliationLabel,
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public', 'home-content'] });
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 3000);
    },
  });

  const admissionCols: DataTableColumn<AdmissionEnquiryRecord>[] = [
    { key: 'ref', header: 'Reference', render: (r) => <span className="font-semibold text-navy">{r.referenceNumber}</span> },
    { key: 'stu', header: 'Applicant', render: (r) => r.studentName },
    { key: 'stage', header: 'Stage', render: (r) => r.applyingForStage },
    { key: 'par', header: 'Parent & Contact', render: (r) => `${r.parentName} (${r.phone})` },
    { key: 'date', header: 'Submitted', render: (r) => formatDate(r.submittedAt) },
    {
      key: 'status',
      header: 'Workflow Status',
      render: (r) => (
        <select
          value={r.status}
          onChange={(e) =>
            statusMutation.mutate({
              id: r.id,
              status: e.target.value as AdmissionEnquiryRecord['status'],
            })
          }
          className="input-academic py-1.5 text-xs"
        >
          <option value="NEW">NEW</option>
          <option value="UNDER_REVIEW">UNDER_REVIEW</option>
          <option value="INTERACTION_SCHEDULED">INTERACTION_SCHEDULED</option>
          <option value="APPROVED">APPROVED</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>
      ),
    },
  ];

  const contactCols: DataTableColumn<ContactEnquiryRecord>[] = [
    { key: 'name', header: 'Sender', render: (r) => <span className="font-semibold text-navy">{r.name}</span> },
    { key: 'contact', header: 'Email / Phone', render: (r) => `${r.email} • ${r.phone}` },
    { key: 'sub', header: 'Subject', render: (r) => r.subject },
    { key: 'msg', header: 'Message', render: (r) => <span className="line-clamp-2 max-w-xs text-xs">{r.message}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <button
          type="button"
          onClick={() => toggleContactMutation.mutate(r.id)}
          className={r.status === 'RESOLVED' ? 'badge-forest' : 'badge-gold'}
        >
          {r.status}
        </button>
      ),
    },
  ];

  const feeCols: DataTableColumn<FeeInvoiceRecord>[] = [
    { key: 'inv', header: 'Invoice #', render: (r) => <span className="font-semibold text-navy">{r.invoiceNo}</span> },
    { key: 'stu', header: 'Student', render: (r) => `${r.studentName} (${r.className})` },
    { key: 'term', header: 'Term', render: (r) => r.termLabel },
    { key: 'due', header: 'Amount Due', render: (r) => formatCurrencyINR(r.amountDue) },
    { key: 'paid', header: 'Paid', render: (r) => formatCurrencyINR(r.amountPaid) },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.status === 'PAID' ? 'badge-forest' : 'badge-gold'}>{r.status}</span>
      ),
    },
    {
      key: 'act',
      header: 'Action',
      render: (r) =>
        r.status !== 'PAID' ? (
          <button
            type="button"
            onClick={() => payFeeMutation.mutate(r.id)}
            className="rounded bg-navy px-2.5 py-1 font-heading text-xs font-semibold text-white hover:bg-navy-800"
          >
            Record Payment
          </button>
        ) : (
          <span className="text-xs text-charcoal-400">Settled {r.paidDate}</span>
        ),
    },
  ];

  if (section === 'admissions') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy">
              Admissions & Contact Enquiries
            </h2>
            <p className="mt-1 text-sm text-charcoal-500">
              Review admission enquiries and general contact messages submitted from the public
              website.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAdmTab('admissions')}
              className={`rounded-md px-3.5 py-2 font-heading text-xs font-semibold ${
                admTab === 'admissions' ? 'bg-navy text-white' : 'bg-white text-navy'
              }`}
            >
              Admissions ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setAdmTab('contact')}
              className={`rounded-md px-3.5 py-2 font-heading text-xs font-semibold ${
                admTab === 'contact' ? 'bg-navy text-white' : 'bg-white text-navy'
              }`}
            >
              Contact Messages ({contactEnquiries.length})
            </button>
          </div>
        </div>

        {admTab === 'admissions' ? (
          <DataTable
            data={enquiries}
            columns={admissionCols}
            keyExtractor={(r) => r.id}
            searchableFields={(r) => `${r.referenceNumber} ${r.studentName} ${r.parentName}`}
          />
        ) : (
          <DataTable
            data={contactEnquiries}
            columns={contactCols}
            keyExtractor={(r) => r.id}
            searchableFields={(r) => `${r.name} ${r.subject} ${r.email}`}
          />
        )}
      </div>
    );
  }

  if (section === 'fees') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">Fee Management</h2>
          <p className="mt-1 text-sm text-charcoal-500">
            Generate student fee invoices, monitor dues, and record payment settlements.
          </p>
        </div>

        <div className="card-academic flex flex-wrap items-end gap-3 p-5">
          <div>
            <label className="label-academic">Student</label>
            <select
              className="input-academic"
              value={feeStudentId}
              onChange={(e) => setFeeStudentId(e.target.value)}
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} ({s.className})
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="label-academic">Fee Description</label>
            <input
              className="input-academic"
              value={feeTerm}
              onChange={(e) => setFeeTerm(e.target.value)}
            />
          </div>
          <div>
            <label className="label-academic">Amount (INR)</label>
            <input
              type="number"
              className="input-academic w-32"
              value={feeAmount}
              onChange={(e) => setFeeAmount(e.target.value)}
            />
          </div>
          <div>
            <label className="label-academic">Due Date</label>
            <input
              type="date"
              className="input-academic"
              value={feeDueDate}
              onChange={(e) => setFeeDueDate(e.target.value)}
            />
          </div>
          <button
            type="button"
            disabled={!feeStudentId || !feeTerm}
            onClick={() => {
              const stu = students.find((s) => s.id === feeStudentId);
              if (!stu) return;
              createFeeMutation.mutate({
                invoiceNo: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                studentId: stu.id,
                studentName: stu.fullName,
                className: `${stu.className} - ${stu.sectionName}`,
                termLabel: feeTerm,
                amountDue: Number(feeAmount) || 0,
                amountPaid: 0,
                dueDate: feeDueDate,
                status: 'PENDING',
              });
              setFeeStudentId('');
            }}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" />
            Issue Invoice
          </button>
        </div>

        <DataTable
          data={fees}
          columns={feeCols}
          keyExtractor={(r) => r.id}
          searchableFields={(r) => `${r.invoiceNo} ${r.studentName} ${r.status}`}
        />
      </div>
    );
  }

  if (section === 'reports') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">Reports & Analytics</h2>
          <p className="mt-1 text-sm text-charcoal-500">
            Institutional attendance, admissions conversion, and fee collection insights.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card-academic p-6">
            <h3 className="font-serif text-lg font-semibold text-navy">
              Attendance Trend (Last 5 Months)
            </h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={overview?.monthlyAttendanceTrend ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[85, 100]} />
                  <Tooltip />
                  <Bar dataKey="rate" fill="#142B49" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-academic p-6">
            <h3 className="font-serif text-lg font-semibold text-navy">
              Admissions Funnel Breakdown
            </h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={overview?.admissionFunnel ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="stage" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#C5A15A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy">School Settings</h2>
        <p className="mt-1 text-sm text-charcoal-500">
          Configure academic session defaults, affiliation metadata, and portal policies.
        </p>
      </div>

      <div className="card-academic max-w-2xl space-y-5 p-6">
        <div>
          <label className="label-academic">Active Academic Session</label>
          <input
            className="input-academic"
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
          />
        </div>
        <div>
          <label className="label-academic">CBSE Affiliation Label (Shown in Footer & About)</label>
          <input
            className="input-academic"
            value={affiliationLabel}
            onChange={(e) => setAffiliationLabel(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => saveSettingsMutation.mutate()}
            className="btn-primary"
          >
            Save School Settings
          </button>
          {IS_MOCK_API_ENABLED && (
            <button
              type="button"
              onClick={() => {
                resetMockDb();
                queryClient.invalidateQueries();
                setSettingsSaved(true);
              }}
              className="btn-outline-navy"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Demo Store
            </button>
          )}
        </div>
        {settingsSaved && (
          <p className="flex items-center gap-2 text-sm text-forest">
            <CheckCircle2 className="h-4 w-4" />
            Settings updated and persisted.
          </p>
        )}
      </div>
    </div>
  );
};
