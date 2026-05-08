import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Shield, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  const fields = [
    { icon: User, label: 'Full Name', value: user?.name, color: 'var(--color-brand)', bg: 'var(--color-brand-muted)' },
    { icon: Mail, label: 'Email', value: user?.email, color: 'var(--color-sky)', bg: 'var(--color-sky-muted)' },
    { icon: Shield, label: 'Role', value: user?.role, color: 'var(--color-amber)', bg: 'var(--color-amber-muted)' },
    { icon: Calendar, label: 'Member Since', value: user?.createdAt ? format(new Date(user.createdAt), 'MMMM d, yyyy') : '—', color: 'var(--color-green)', bg: 'var(--color-green-muted)' },
  ];

  return (
    <div className="animate-enter space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-1)]">Settings</h1>
        <p className="text-sm text-[var(--color-text-3)] mt-1">Manage your profile</p>
      </div>

      <div className="card p-7">
        <div className="flex items-center gap-4 mb-7">
          <div className="avatar w-14 h-14 rounded-2xl text-xl" style={{ background: 'linear-gradient(135deg, var(--color-brand), #8b5cf6)' }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text-1)]">{user?.name}</h2>
            <p className="text-sm text-[var(--color-text-3)]">{user?.role === 'ADMIN' ? 'Administrator' : 'Team Member'}</p>
          </div>
        </div>

        <div className="space-y-3">
          {fields.map((f, i) => (
            <div key={i} className={`flex items-center gap-4 p-4 rounded-xl bg-[var(--color-surface-2)] animate-enter stagger-${i + 1}`}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: f.bg }}>
                <f.icon className="w-[18px] h-[18px]" style={{ color: f.color }} />
              </div>
              <div>
                <p className="text-[11px] text-[var(--color-text-3)]">{f.label}</p>
                <p className="text-sm font-medium text-[var(--color-text-1)]">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
