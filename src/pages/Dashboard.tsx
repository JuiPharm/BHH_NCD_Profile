import { Activity, AlertTriangle, ClipboardList, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AlertPanel } from '../components/AlertPanel';
import { StatCard } from '../components/StatCard';
import { TrendChart } from '../components/TrendChart';
import { api } from '../lib/api';
import type { DashboardSummary, Observation } from '../types';

export function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.dashboard()
      .then((data) => {
        setSummary(data);
        setObservations(data.latestObservations || []);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'โหลด Dashboard ไม่สำเร็จ'));
  }, []);

  if (error) return <div className="alert-error">{error}</div>;
  if (!summary) return <div className="loading-card">กำลังโหลด Dashboard...</div>;

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-gradient-to-r from-bhh-navy to-bhh-blue p-6 text-white shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">Clinical Registry</p>
        <h2 className="mt-2 text-3xl font-black">BHH Chronic Care Dashboard</h2>
        <p className="mt-2 max-w-3xl text-blue-50">ติดตามโรคเรื้อรัง, BP, Weight, HbA1c, LDL และ alert จากข้อมูลจริงที่บันทึกใน Google Sheets</p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard title="Patients" value={summary.totalPatients} note="จำนวนผู้ป่วยทั้งหมด" icon={<Users />} tone="blue" />
        <StatCard title="Observations" value={summary.totalObservations} note="จำนวนรายการวัดผล" icon={<ClipboardList />} tone="slate" />
        <StatCard title="Uncontrolled BP" value={summary.uncontrolledBp} note="SBP ≥ 140 หรือ DBP ≥ 90" icon={<AlertTriangle />} tone="red" />
        <StatCard title="Uncontrolled DM" value={summary.uncontrolledDm} note="HbA1c ≥ 7" icon={<Activity />} tone="red" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <TrendChart title="BP Trend" observations={observations} type="Blood Pressure" mode="bp" unit="mmHg" />
        <TrendChart title="Weight Trend" observations={observations} type="Weight" unit="kg" />
        <TrendChart title="HbA1c Trend" observations={observations} type="HbA1c" unit="%" />
        <TrendChart title="LDL Trend" observations={observations} type="LDL" unit="mg/dL" />
      </section>

      <AlertPanel observations={observations} />
    </div>
  );
}
