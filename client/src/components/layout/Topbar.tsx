import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Menu, Search } from 'lucide-react';

interface TopbarProps {
  onMenuClick: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-14 px-4 sm:px-6 border-b border-[var(--color-border-1)] bg-[rgba(9,9,11,0.85)] backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden p-2 rounded-lg hover:bg-[var(--color-surface-3)] text-[var(--color-text-3)] transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-3)]" />
          <input type="text" placeholder="Search..." className="input pl-9 py-2 w-56 text-sm bg-[var(--color-surface-2)]" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-[var(--color-text-1)]">{user?.name}</p>
          <p className="text-[11px] text-[var(--color-text-3)]">{user?.role}</p>
        </div>
        <div className="avatar w-8 h-8 rounded-lg text-xs" style={{ background: 'linear-gradient(135deg, var(--color-brand), #8b5cf6)' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
