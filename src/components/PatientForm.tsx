import { useEffect, useState } from 'react';
import { hnHelpText, isValidHN, normalizeHN } from '../lib/hn';
import type { Patient } from '../types';

interface Props {
  initial?: Partial<Patient>;
  submitLabel?: string;
  onSubmit: (patient: Omit<Patient, 'id'> | Patient) => Promise<void>;
}

const blank: Omit<Patient, 'id'> = {
  hn: '',
  first_name: '',
  last_name: '',
  dob: '',
  gender: '',
  phone: '',
  address: '',
  primary_physician: ''
};

export function PatientForm({ initial, submitLabel = 'บันทึกผู้ป่วย', onSubmit }: Props) {
  const [form, setForm] = useState<Omit<Patient, 'id'> | Patient>({ ...blank, ...initial } as Patient);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({ ...blank, ...initial } as Patient);
  }, [initial]);

  function update(name: keyof Patient, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = normalizeHN(form.hn);
    if (!isValidHN(normalized)) {
      setError(hnHelpText());
      return;
    }
    if (!form.first_name || !form.last_name) {
      setError('กรุณากรอกชื่อและนามสกุล');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await onSubmit({ ...form, hn: normalized });
      if (!initial?.id) setForm(blank);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4">
      <div>
        <h3 className="text-lg font-bold text-slate-900">ข้อมูลผู้ป่วย</h3>
        <p className="text-sm text-slate-500">HN จะถูก format และบันทึกเป็น Text เสมอ</p>
      </div>

      {error && <div className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="field-label">
          HN <span className="text-red-600">*</span>
          <input
            className="input"
            value={form.hn}
            placeholder="07-12-345678 หรือ 0712345678"
            onChange={(e) => update('hn', e.target.value)}
            onBlur={(e) => update('hn', normalizeHN(e.target.value))}
          />
          <span className="text-xs text-slate-500">{hnHelpText()}</span>
        </label>
        <label className="field-label">
          วันเกิด
          <input className="input" type="date" value={form.dob} onChange={(e) => update('dob', e.target.value)} />
        </label>
        <label className="field-label">
          ชื่อ <span className="text-red-600">*</span>
          <input className="input" value={form.first_name} onChange={(e) => update('first_name', e.target.value)} />
        </label>
        <label className="field-label">
          นามสกุล <span className="text-red-600">*</span>
          <input className="input" value={form.last_name} onChange={(e) => update('last_name', e.target.value)} />
        </label>
        <label className="field-label">
          เพศ
          <select className="input" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
            <option value="">เลือก</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label className="field-label">
          เบอร์โทร
          <input className="input" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </label>
        <label className="field-label md:col-span-2">
          แพทย์เจ้าของไข้
          <input className="input" value={form.primary_physician} onChange={(e) => update('primary_physician', e.target.value)} />
        </label>
        <label className="field-label md:col-span-2">
          ที่อยู่
          <textarea className="input min-h-24" value={form.address} onChange={(e) => update('address', e.target.value)} />
        </label>
      </div>

      <button className="btn-primary w-full sm:w-auto" disabled={saving}>
        {saving ? 'กำลังบันทึก...' : submitLabel}
      </button>
    </form>
  );
}
