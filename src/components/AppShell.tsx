import { Activity, Home, LogOut, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export function AppShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const user = api.currentUser();

  function logout() {
    api.logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-bhh-navy p-2 text-white shadow-sm">
              <Activity size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-bhh-blue">BHH</p>
              <h1 className="text-base font-bold text-slate-900">Chronic Care</h1>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
              <Home size={17} /> Dashboard
            </NavLink>
            <NavLink to="/patients" className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
              <Users size={17} /> Patients
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name || 'User'}</p>
              <p className="text-xs text-slate-500">{user?.role || 'viewer'}</p>
            </div>
            <button onClick={logout} className="btn-ghost" title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
