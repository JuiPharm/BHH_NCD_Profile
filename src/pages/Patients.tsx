import { PlusCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PatientForm } from '../components/PatientForm';
import { PatientTable } from '../components/PatientTable';
import { api } from '../lib/api';
import type { Patient } from '../types';

export function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  async function load() {
    try {
      setPatients(await api.listPatients());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'โหลดรายชื่อผู้ป่วยไม่สำเร็จ');
    }
  }

  useEffect(() => { void load(); }, []);

  async function createPatient(patient: Omit<Patient, 'id'> | Patient) {
    await api.createPatient(patient as Omit<Patient, 'id'>);
    setShowForm(false);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="page-title">Patient Management</h2>
          <p className="text-slate-500">เพิ่ม ค้นหา และเปิด profile ผู้ป่วย</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm((v) => !v)}>
          <PlusCircle size={18} /> {showForm ? 'ปิดฟอร์ม' : 'เพิ่มผู้ป่วย'}
        </button>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {showForm && <PatientForm onSubmit={createPatient} />}
      <PatientTable patients={patients} />
    </div>
  );
}
