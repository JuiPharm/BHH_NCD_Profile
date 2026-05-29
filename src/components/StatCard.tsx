import type { ReactNode } from 'react';

interface Props {
  title: string;
  value: string | number;
  note?: string;
  icon?: ReactNode;
  tone?: 'blue' | 'green' | 'red' | 'slate';
}

const toneClass = {
  blue: 'bg-blue-50 text-blue-700 ring-blue-100',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  red: 'bg-red-50 text-red-700 ring-red-100',
  slate: 'bg-slate-50 text-slate-700 ring-slate-100'
};

export function StatCard({ title, value, note, icon, tone = 'blue' }: Props) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          {note && <p className="mt-1 text-sm text-slate-500">{note}</p>}
        </div>
        {icon && <div className={`rounded-2xl p-3 ring-1 ${toneClass[tone]}`}>{icon}</div>}
      </div>
    </div>
  );
}
