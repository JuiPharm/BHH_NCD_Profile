import { Activity } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@bhh.local');
  const [password, setPassword] = useState('Admin123!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เข้าสู่ระบบไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-bhh-navy via-bhh-blue to-slate-900 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-2xl bg-bhh-navy p-3 text-white"><Activity /></div>
          <div>
            <p className="text-sm font-bold tracking-wide text-bhh-blue">BHH Chronic Care</p>
            <h1 className="text-2xl font-black text-slate-900">เข้าสู่ระบบ</h1>
          </div>
        </div>

        {error && <div className="mb-4 rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</div>}

        <label className="field-label mb-4">
          Email
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field-label mb-6">
          Password
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="btn-primary w-full" disabled={loading}>{loading ? 'กำลังเข้าสู่ระบบ...' : 'Login'}</button>
        <p className="mt-4 text-center text-xs text-slate-500">เปลี่ยน password หลังติดตั้งจริงใน Google Sheet users</p>
      </form>
    </div>
  );
}
