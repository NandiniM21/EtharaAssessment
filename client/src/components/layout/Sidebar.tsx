import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, Users, Settings, LogOut, Zap, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';

  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/projects', icon: FolderKanban, label: 'Projects' },
    { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
    ...(isAdmin ? [{ to: '/members', icon: Users, label: 'Members' }] : []),
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={onClose} />}

      <aside className={`sidebar fixed md:relative top-0 left-0 h-screen w-[260px] z-40 flex flex-col bg-[var(--color-surface-1)] border-r border-[var(--color-border-1)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[var(--color-brand)] to-purple-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold text-[var(--color-text-1)] tracking-tight">Flowbit</span>
          </div>
          <button onClick={onClose} className="md:hidden p-1.5 rounded-lg hover:bg-[var(--color-surface-3)] text-[var(--color-text-3)]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 mt-2 space-y-0.5 overflow-y-auto">
          {links.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--color-text-1)] bg-[var(--color-surface-3)]'
                    : 'text-[var(--color-text-3)] hover:text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)]'
                }`
              }
            >
              <item.icon className="w-[18px] h-[18px]" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 mt-auto border-t border-[var(--color-border-1)]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl">
            <div className="avatar w-8 h-8 rounded-lg text-xs" style={{ background: 'linear-gradient(135deg, var(--color-brand), #8b5cf6)' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--color-text-1)] truncate">{user?.name}</p>
              <p className="text-[11px] text-[var(--color-text-3)] truncate">{user?.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-[var(--color-red)] hover:bg-[var(--color-red-muted)] transition-colors mt-0.5">
            <LogOut className="w-[18px] h-[18px]" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
