export type Role = 'admin' | 'doctor' | 'nurse' | 'viewer';

export interface ApiUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  token: string;
}

export interface Patient {
  id: string;
  hn: string;
  first_name: string;
  last_name: string;
  dob: string;
  gender: string;
  phone: string;
  address: string;
  primary_physician: string;
  created_at?: string;
  updated_at?: string;
}

export interface Observation {
  id: string;
  patient_id: string;
  observation_type: ObservationType;
  value: string | number;
  unit: string;
  systolic?: string | number;
  diastolic?: string | number;
  observation_date: string;
  notes?: string;
  created_at?: string;
}

export type ObservationType =
  | 'Blood Pressure'
  | 'Weight'
  | 'BMI'
  | 'HbA1c'
  | 'LDL'
  | 'Glucose'
  | 'Uric Acid';

export interface DashboardSummary {
  totalPatients: number;
  totalObservations: number;
  uncontrolledBp: number;
  uncontrolledDm: number;
  latestObservations: Observation[];
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
