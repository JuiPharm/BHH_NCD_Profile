import { ArrowLeft, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertPanel } from '../components/AlertPanel';
import { ObservationForm } from '../components/ObservationForm';
import { PatientForm } from '../components/PatientForm';
import { TrendChart } from '../components/TrendChart';
import { api } from '../lib/api';
import { newestFirst } from '../lib/clinical';
import type { Observation, Patient } from '../types';

export function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [error, setError] = useState('');

  async function load() {
    if (!id) return;
    try {
      const data = await api.getPatient(id);
      setPatient(data.patient);
      setObservations(data.observations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'โหลดข้อมูลผู้ป่วยไม่สำเร็จ');
    }
  }

  useEffect(() => { void load(); }, [id]);

  async function updatePatient(data: Omit<Patient, 'id'> | Patient) {
    await api.updatePatient(data as Patient);
    await load();
  }

  async function addObservation(data: Omit<Observation, 'id'>) {
    await api.createObservation(data);
    await load();
  }

  async function deletePatient() {
    if (!patient) return;
    const ok = window.confirm(`ลบผู้ป่วย ${patient.hn} ${patient.first_name} ${patient.last_name}?`);
    if (!ok) return;
    await api.deletePatient(patient.id);
    navigate('/patients');
  }

  if (error) return <div className="alert-error">{error}</div>;
  if (!patient) return <div className="loading-card">กำลังโหลดข้อมูลผู้ป่วย...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <Link to="/patients" className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-bhh-blue"><ArrowLeft size={16} /> กลับรายชื่อ</Link>
          <h2 className="page-title">{patient.first_name} {patient.last_name}</h2>
          <p className="font-mono text-bhh-blue">HN: {patient.hn}</p>
        </div>
        <button onClick={deletePatient} className="btn-danger"><Trash2 size={18} /> ลบผู้ป่วย</button>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <PatientForm initial={patient} submitLabel="อัปเดตผู้ป่วย" onSubmit={updatePatient} />
        <ObservationForm patientId={patient.id} onSubmit={addObservation} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <TrendChart title="BP Trend" observations={observations} type="Blood Pressure" mode="bp" unit="mmHg" />
        <TrendChart title="Weight Trend" observations={observations} type="Weight" unit="kg" />
        <TrendChart title="HbA1c Trend" observations={observations} type="HbA1c" unit="%" />
        <TrendChart title="LDL Trend" observations={observations} type="LDL" unit="mg/dL" />
      </section>

      <AlertPanel observations={observations} />

      <section className="card">
        <h3 className="mb-4 text-lg font-bold text-slate-900">Observation Timeline</h3>
        <div className="space-y-3">
          {newestFirst(observations).map((obs) => (
            <div key={obs.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                <p className="font-semibold text-slate-900">{obs.observation_type}: {obs.value} {obs.unit}</p>
                <p className="text-sm text-slate-500">{obs.observation_date}</p>
              </div>
              {obs.notes && <p className="mt-1 text-sm text-slate-600">{obs.notes}</p>}
            </div>
          ))}
          {observations.length === 0 && <p className="rounded-2xl bg-slate-50 p-5 text-center text-slate-500">ยังไม่มี observation</p>}
        </div>
      </section>
    </div>
  );
}
