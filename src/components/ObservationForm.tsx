import { useState } from 'react';
import type { Observation, ObservationType } from '../types';

interface Props {
  patientId: string;
  onSubmit: (observation: Omit<Observation, 'id'>) => Promise<void>;
}

const types: ObservationType[] = ['Blood Pressure', 'Weight', 'BMI', 'HbA1c', 'LDL', 'Glucose', 'Uric Acid'];

const unitMap: Record<ObservationType, string> = {
  'Blood Pressure': 'mmHg',
  Weight: 'kg',
  BMI: 'kg/m2',
  HbA1c: '%',
  LDL: 'mg/dL',
  Glucose: 'mg/dL',
  'Uric Acid': 'mg/dL'
};

export function ObservationForm({ patientId, onSubmit }: Props) {
  const [type, setType] = useState<ObservationType>('Blood Pressure');
  const [value, setValue] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (type === 'Blood Pressure') {
      if (!systolic || !diastolic) {
        setError('กรุณากรอก SBP และ DBP');
        return;
      }
    } else if (!value) {
      setError('กรุณากรอกค่า observation');
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        patient_id: patientId,
        observation_type: type,
        value: type === 'Blood Pressure' ? `${systolic}/${diastolic}` : value,
        unit: unitMap[type],
        systolic: type === 'Blood Pressure' ? systolic : '',
        diastolic: type === 'Blood Pressure' ? diastolic : '',
        observation_date: date,
        notes
      });
      setValue('');
      setSystolic('');
      setDiastolic('');
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึก observation ไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4">
      <div>
        <h3 className="text-lg font-bold text-slate-900">เพิ่ม Observation</h3>
        <p className="text-sm text-slate-500">ข้อมูลนี้จะถูกนำไปสร้างกราฟ BP, Weight, HbA1c, LDL และอื่น ๆ</p>
      </div>
      {error && <div className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="field-label">
          ประเภท
          <select className="input" value={type} onChange={(e) => setType(e.target.value as ObservationType)}>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="field-label">
          วันที่
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>

        {type === 'Blood Pressure' ? (
          <>
            <label className="field-label">
              SBP
              <input className="input" type="number" inputMode="decimal" value={systolic} onChange={(e) => setSystolic(e.target.value)} />
            </label>
            <label className="field-label">
              DBP
              <input className="input" type="number" inputMode="decimal" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} />
            </label>
          </>
        ) : (
          <label className="field-label md:col-span-2">
            ค่า ({unitMap[type]})
            <input className="input" type="number" inputMode="decimal" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} />
          </label>
        )}

        <label className="field-label md:col-span-2">
          Note
          <textarea className="input min-h-20" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>
      </div>
      <button className="btn-primary w-full sm:w-auto" disabled={saving}>{saving ? 'กำลังบันทึก...' : 'บันทึก Observation'}</button>
    </form>
  );
}
