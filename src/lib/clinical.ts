import type { Observation } from '../types';

export function toNumber(value: string | number | undefined): number | null {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function bpStatus(obs: Observation): 'good' | 'warning' | 'unknown' {
  const sbp = toNumber(obs.systolic);
  const dbp = toNumber(obs.diastolic);
  if (sbp === null || dbp === null) return 'unknown';
  if (sbp >= 140 || dbp >= 90) return 'warning';
  return 'good';
}

export function labStatus(type: string, value: string | number): 'good' | 'warning' | 'unknown' {
  const n = toNumber(value);
  if (n === null) return 'unknown';
  if (type === 'HbA1c') return n < 7 ? 'good' : 'warning';
  if (type === 'LDL') return n < 100 ? 'good' : 'warning';
  if (type === 'Glucose') return n < 130 ? 'good' : 'warning';
  if (type === 'Uric Acid') return n < 6 ? 'good' : 'warning';
  return 'unknown';
}

export function newestFirst<T extends { observation_date?: string; created_at?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ad = new Date(a.observation_date || a.created_at || 0).getTime();
    const bd = new Date(b.observation_date || b.created_at || 0).getTime();
    return bd - ad;
  });
}
