import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Observation } from '../types';
import { bpStatus, labStatus, newestFirst } from '../lib/clinical';

export function AlertPanel({ observations }: { observations: Observation[] }) {
  const latest = newestFirst(observations).slice(0, 10);
  const alerts = latest.filter((obs) => {
    if (obs.observation_type === 'Blood Pressure') return bpStatus(obs) === 'warning';
    return labStatus(obs.observation_type, obs.value) === 'warning';
  });

  return (
    <section className="card">
      <div className="mb-4 flex items-center gap-2">
        <AlertTriangle className="text-red-600" size={22} />
        <h3 className="text-lg font-bold text-slate-900">Clinical Alerts</h3>
      </div>

      {alerts.length === 0 ? (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          <CheckCircle2 size={18} /> ยังไม่พบค่า warning จากข้อมูลล่าสุด
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((obs) => (
            <div key={obs.id} className="rounded-2xl border border-red-100 bg-red-50 p-4">
              <p className="font-semibold text-red-800">{obs.observation_type}: {obs.value} {obs.unit}</p>
              <p className="text-sm text-red-700">วันที่ {obs.observation_date} {obs.notes ? `- ${obs.notes}` : ''}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
