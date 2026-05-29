import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Patient } from '../types';

export function PatientTable({ patients }: { patients: Patient[] }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const query = q.toLowerCase().trim();
    if (!query) return patients;
    return patients.filter((p) => [p.hn, p.first_name, p.last_name, p.phone, p.primary_physician].join(' ').toLowerCase().includes(query));
  }, [patients, q]);

  return (
    <section className="card">
      <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-900">รายชื่อผู้ป่วย</h3>
          <p className="text-sm text-slate-500">ค้นด้วย HN, ชื่อ, โทรศัพท์ หรือแพทย์</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input className="input pl-10" placeholder="ค้นหา..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead>
            <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3">HN</th>
              <th className="px-4 py-3">ชื่อ-สกุล</th>
              <th className="px-4 py-3">เพศ</th>
              <th className="px-4 py-3">โทร</th>
              <th className="px-4 py-3">แพทย์</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-blue-50/40">
                <td className="px-4 py-3 font-mono font-semibold text-bhh-blue">{p.hn}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{p.first_name} {p.last_name}</td>
                <td className="px-4 py-3 text-slate-600">{p.gender || '-'}</td>
                <td className="px-4 py-3 text-slate-600">{p.phone || '-'}</td>
                <td className="px-4 py-3 text-slate-600">{p.primary_physician || '-'}</td>
                <td className="px-4 py-3 text-right">
                  <Link className="btn-small" to={`/patients/${p.id}`}>เปิดข้อมูล</Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-slate-500" colSpan={6}>ไม่พบข้อมูล</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
