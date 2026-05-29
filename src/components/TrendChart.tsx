import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { Observation } from '../types';
import { toNumber } from '../lib/clinical';

interface Props {
  title: string;
  observations: Observation[];
  type: Observation['observation_type'];
  mode?: 'bp' | 'single';
  unit?: string;
}

function formatDate(date: string) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('th-TH', { month: 'short', day: 'numeric' });
}

export function TrendChart({ title, observations, type, mode = 'single', unit }: Props) {
  const data = observations
    .filter((item) => item.observation_type === type)
    .sort((a, b) => new Date(a.observation_date).getTime() - new Date(b.observation_date).getTime())
    .map((item) => ({
      date: formatDate(item.observation_date),
      value: toNumber(item.value),
      systolic: toNumber(item.systolic),
      diastolic: toNumber(item.diastolic)
    }));

  return (
    <section className="card min-h-[340px]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-500">แสดงจากข้อมูล observation จริงใน Google Sheet</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{unit || type}</span>
      </div>

      {data.length === 0 ? (
        <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
          ยังไม่มีข้อมูลสำหรับกราฟนี้
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {mode === 'bp' ? (
              <LineChart data={data} margin={{ left: -20, right: 15, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="systolic" name="SBP" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="diastolic" name="DBP" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            ) : (
              <AreaChart data={data} margin={{ left: -20, right: 15, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="value" name={type} strokeWidth={3} fillOpacity={0.18} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
