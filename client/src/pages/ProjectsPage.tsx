import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useProjects, useCreateProject, useDeleteProject } from '@/hooks/useProjects';
import { Plus, FolderKanban, Trash2, X } from 'lucide-react';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { format } from 'date-fns';

const ProjectsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: projects, isLoading } = useProjects();
  const createProject = useCreateProject();
  const deleteProject = useDeleteProject();
  const isAdmin = user?.role === 'ADMIN';
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProject.mutateAsync({ title, description });
    setTitle(''); setDescription(''); setShowModal(false);
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-1)]">Projects</h1>
          <p className="text-sm text-[var(--color-text-3)] mt-1">{projects?.length || 0} projects total</p>
        </div>
        {isAdmin && <button onClick={() => setShowModal(true)} className="btn btn-primary"><Plus className="w-4 h-4" /> New Project</button>}
      </div>

      {isLoading ? <LoadingSkeleton count={6} /> : !projects?.length ? (
        <EmptyState title="No projects yet" description="Create your first project to get started." icon={<FolderKanban className="w-8 h-8 text-[var(--color-text-3)]" />} action={isAdmin ? <button onClick={() => setShowModal(true)} className="btn btn-primary"><Plus className="w-4 h-4" /> Create Project</button> : undefined} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <div key={project.id} className={`card card-interactive p-5 animate-enter stagger-${Math.min(i + 1, 6)}`} onClick={() => navigate(`/projects/${project.id}`)}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[var(--color-brand-muted)] flex items-center justify-center">
                  <FolderKanban className="w-[18px] h-[18px] text-[var(--color-brand)]" />
                </div>
                {isAdmin && (
                  <button onClick={e => { e.stopPropagation(); deleteProject.mutate(project.id); }} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-[var(--color-red-muted)] transition-all">
                    <Trash2 className="w-4 h-4 text-[var(--color-red)]" />
                  </button>
                )}
              </div>
              <h3 className="text-sm font-semibold text-[var(--color-text-1)] mb-1 truncate">{project.title}</h3>
              <p className="text-xs text-[var(--color-text-3)] mb-4 line-clamp-2 min-h-[32px]">{project.description || 'No description'}</p>
              <div className="flex items-center justify-between text-[11px] text-[var(--color-text-3)] mb-2">
                <span>{project.taskCount} tasks</span>
                <span className="tabular-nums">{project.progress}%</span>
              </div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${project.progress}%` }} /></div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--color-border-1)]">
                <span className="text-[11px] text-[var(--color-text-3)]">by {project.createdBy.name}</span>
                <span className="text-[11px] text-[var(--color-text-3)]">{format(new Date(project.createdAt), 'MMM d')}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--color-text-1)]">Create Project</h2>
              <button onClick={() => setShowModal(false)} className="btn-ghost p-2"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Project name" className="input" required />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional description..." className="input min-h-[100px]" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={createProject.isPending} className="btn btn-primary flex-1">
                  {createProject.isPending ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
