import type { ApiResponse, ApiUser, DashboardSummary, Observation, Patient } from '../types';

declare global {
  interface Window {
    BHH_CONFIG?: {
      GAS_WEB_APP_URL?: string;
      APP_NAME?: string;
    };
  }
}

const GAS_URL = (
  window.BHH_CONFIG?.GAS_WEB_APP_URL ||
  (import.meta.env.VITE_GAS_WEB_APP_URL as string | undefined) ||
  ''
).trim();
const TOKEN_KEY = 'bhh_session_token';
const USER_KEY = 'bhh_session_user';

async function request<T>(action: string, payload: Record<string, unknown> = {}): Promise<T> {
  if (!GAS_URL || GAS_URL.includes('PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE')) {
    throw new Error('ยังไม่ได้ตั้งค่า Apps Script URL กรุณาแก้ไฟล์ docs/config.js');
  }

  const token = localStorage.getItem(TOKEN_KEY);
  const res = await fetch(GAS_URL, {
    method: 'POST',
    // text/plain avoids CORS preflight in Apps Script Web App.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, token, payload })
  });

  const json = (await res.json()) as ApiResponse<T>;
  if (!json.ok) throw new Error(json.error || 'API error');
  return json.data as T;
}

export const api = {
  async login(email: string, password: string): Promise<ApiUser> {
    const user = await request<ApiUser>('auth.login', { email, password });
    localStorage.setItem(TOKEN_KEY, user.token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  currentUser(): ApiUser | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as ApiUser) : null;
  },

  dashboard(): Promise<DashboardSummary> {
    return request<DashboardSummary>('dashboard.summary');
  },

  listPatients(): Promise<Patient[]> {
    return request<Patient[]>('patients.list');
  },

  getPatient(id: string): Promise<{ patient: Patient; observations: Observation[] }> {
    return request('patients.get', { id });
  },

  createPatient(patient: Omit<Patient, 'id'>): Promise<Patient> {
    return request<Patient>('patients.create', patient);
  },

  updatePatient(patient: Patient): Promise<Patient> {
    return request<Patient>('patients.update', patient as unknown as Record<string, unknown>);
  },

  deletePatient(id: string): Promise<{ deleted: true }> {
    return request('patients.delete', { id });
  },

  createObservation(observation: Omit<Observation, 'id'>): Promise<Observation> {
    return request<Observation>('observations.create', observation as unknown as Record<string, unknown>);
  }
};
