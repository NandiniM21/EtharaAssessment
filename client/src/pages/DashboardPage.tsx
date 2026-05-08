import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useProjects } from '@/hooks/useProjects';
import { useTasks } from '@/hooks/useTasks';
import { FolderKanban, CheckSquare, Clock, TrendingUp, CalendarDays, ArrowRight, Zap } from 'lucide-react';
import StatusBadge from '@/components/shared/StatusBadge';
import PriorityBadge from '@/components/shared/PriorityBadge';
import { format, isAfter } from 'date-fns';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: projects, isLoading: pLoading } = useProjects();
  const { data: tasks, isLoading: tLoading } = useTasks();
  const loading = pLoading || tLoading;

  const totalProjects = projects?.length || 0;
  const totalTasks = tasks?.length || 0;
  const completed = tasks?.filter(t => t.status === 'COMPLETED').length || 0;
  const pending = tasks?.filter(t => t.status === 'PENDING').length || 0;
  const inProgress = tasks?.filter(t => t.status === 'IN_PROGRESS').length || 0;
  const completionRate = totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  const recentTasks = tasks?.slice(0, 5) || [];
  const upcoming = tasks?.filter(t => t.dueDate && t.status !== 'COMPLETED' && isAfter(new Date(t.dueDate), new Date())).sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()).slice(0, 5) || [];

  const greeting = new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening';
  const firstName = user?.name?.split(' ')[0] || '';

  if (loading) {
    return (
      <div className="space-y-6 animate-enter">
        <div className="skeleton h-16 w-72" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="skeleton h-72" />
          <div className="skeleton h-72" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Greeting with enhanced animation */}
      <div className="animate-slide-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-1)] tracking-tight bg-gradient-to-r from-[var(--color-text-1)] via-[var(--color-brand)] to-[var(--color-text-1)] bg-clip-text text-transparent">
          Good {greeting}, {firstName}
        </h1>
        <p className="text-base text-[var(--color-text-3)] mt-2">
          {totalTasks === 0 ? 'Create your first task to get started.' : `You have ${pending + inProgress} active tasks across ${totalProjects} projects.`}
        </p>
      </div>

      {/* Stats row with holographic cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Projects', value: totalProjects, icon: FolderKanban, color: 'var(--color-brand)', bg: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))' },
          { label: 'Total Tasks', value: totalTasks, icon: CheckSquare, color: 'var(--color-sky)', bg: 'linear-gradient(135deg, rgba(56,189,248,0.15), rgba(99,102,241,0.15))' },
          { label: 'Completed', value: completed, icon: TrendingUp, color: 'var(--color-green)', bg: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(56,189,248,0.15))' },
          { label: 'In Progress', value: inProgress, icon: Clock, color: 'var(--color-amber)', bg: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(34,197,94,0.15))' },
        ].map((s, i) => (
          <div key={i} className={`neu-card holographic p-6 animate-enter stagger-${i + 1} hover:scale-105 transition-transform duration-300 cursor-pointer`}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center animate-glow" style={{ background: s.bg }}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
            </div>
            <p className="text-3xl font-bold text-[var(--color-text-1)] tabular-nums">{s.value}</p>
            <p className="text-sm text-[var(--color-text-3)] mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Completion rate bar with enhanced design */}
      {totalTasks > 0 && (
        <div className="neu-card holographic p-6 animate-enter stagger-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-brand)] to-purple-500 flex items-center justify-center animate-pulse">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-[var(--color-text-1)]">Overall Completion</span>
            </div>
            <span className="text-lg font-bold text-[var(--color-text-1)] tabular-nums">{completionRate}%</span>
          </div>
          <div className="progress-track h-3 rounded-full overflow-hidden">
            <div className="progress-fill animate-enter" style={{ width: `${completionRate}%`, animationDelay: '0.5s' }} />
          </div>
          <div className="flex justify-between mt-3 text-sm text-[var(--color-text-3)]">
            <span>{completed} done</span>
            <span>{pending + inProgress} remaining</span>
          </div>
        </div>
      )}

      {/* Two-column content with asymmetric layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <div className="neu-card holographic p-6 animate-enter stagger-5 asymmetric-layout">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[var(--color-text-1)]">Recent Tasks</h2>
            <button onClick={() => navigate('/tasks')} className="btn-ghost text-sm hover:scale-110 transition-transform">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {recentTasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckSquare className="w-12 h-12 text-[var(--color-text-3)] mx-auto mb-3 opacity-40 animate-float" />
              <p className="text-base text-[var(--color-text-3)]">No tasks yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task, index) => (
                <div key={task.id} onClick={() => navigate(`/tasks/${task.id}`)} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gradient-to-r hover:from-[var(--color-surface-3)] hover:to-[var(--color-surface-2)] cursor-pointer transition-all duration-300 hover:scale-102 animate-enter" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="text-base font-medium text-[var(--color-text-1)] truncate">{task.title}</p>
                    <p className="text-sm text-[var(--color-text-3)] mt-1 truncate">{task.project.title}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="neu-card holographic p-6 animate-enter stagger-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[var(--color-text-1)]">Upcoming Deadlines</h2>
          </div>
          {upcoming.length === 0 ? (
            <div className="text-center py-12">
              <CalendarDays className="w-12 h-12 text-[var(--color-text-3)] mx-auto mb-3 opacity-40 animate-float" />
              <p className="text-base text-[var(--color-text-3)]">No upcoming deadlines</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((task, index) => (
                <div key={task.id} onClick={() => navigate(`/tasks/${task.id}`)} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gradient-to-r hover:from-[var(--color-surface-3)] hover:to-[var(--color-surface-2)] cursor-pointer transition-all duration-300 hover:scale-102 animate-enter" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--color-amber)] to-orange-500 flex items-center justify-center flex-shrink-0 animate-glow">
                      <CalendarDays className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-medium text-[var(--color-text-1)] truncate">{task.title}</p>
                      <p className="text-sm text-[var(--color-text-3)]">{format(new Date(task.dueDate!), 'MMM d, yyyy')}</p>
                    </div>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Projects grid with enhanced cards */}
      {projects && projects.length > 0 && (
        <div className="animate-enter stagger-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[var(--color-text-1)]">Projects</h2>
            <button onClick={() => navigate('/projects')} className="btn-ghost text-sm hover:scale-110 transition-transform">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((p, index) => (
              <div key={p.id} onClick={() => navigate(`/projects/${p.id}`)} className="neu-card holographic p-6 cursor-pointer hover:scale-105 transition-all duration-300 animate-enter" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-brand)] to-purple-500 flex items-center justify-center animate-pulse">
                    <FolderKanban className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text-1)] truncate">{p.title}</h3>
                </div>
                <div className="flex items-center justify-between text-sm text-[var(--color-text-3)] mb-3">
                  <span>{p.taskCount} tasks</span>
                  <span className="tabular-nums font-medium">{p.progress}%</span>
                </div>
                <div className="progress-track rounded-full">
                  <div className="progress-fill animate-enter" style={{ width: `${p.progress}%`, animationDelay: `${0.5 + index * 0.1}s` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
