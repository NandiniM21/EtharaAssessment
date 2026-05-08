import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useProjects, useUpdateProject, useDeleteProject } from '@/hooks/useProjects';
import { useTasks } from '@/hooks/useTasks';
import { ArrowLeft, Save, Trash2, FolderKanban, CheckSquare } from 'lucide-react';
import StatusBadge from '@/components/shared/StatusBadge';
import PriorityBadge from '@/components/shared/PriorityBadge';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import { format } from 'date-fns';

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const { data: projects, isLoading: pL } = useProjects();
  const { data: allTasks, isLoading: tL } = useTasks();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const project = projects?.find(p => p.id === id);
  const projectTasks = allTasks?.filter(t => t.projectId === id) || [];

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (project) { setTitle(project.title); setDescription(project.description || ''); } }, [project]);

  const handleSave = async () => {
    if (!id) return;
    await updateProject.mutateAsync({ id, data: { title, description } });
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = async () => { if (!id) return; await deleteProject.mutateAsync(id); navigate('/projects'); };

  const loading = pL || tL;
  if (loading) return <div className="p-8"><LoadingSkeleton type="row" count={6} /></div>;
  if (!project) return (
    <div className="animate-enter p-8 text-center">
      <p className="text-[var(--color-text-3)]">Project not found</p>
      <button onClick={() => navigate('/projects')} className="btn btn-primary mt-4"><ArrowLeft className="w-4 h-4" /> Back</button>
    </div>
  );

  const completed = projectTasks.filter(t => t.status === 'COMPLETED').length;
  const inProgress = projectTasks.filter(t => t.status === 'IN_PROGRESS').length;
  const pending = projectTasks.filter(t => t.status === 'PENDING').length;

  return (
    <div className="animate-enter max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <button onClick={() => navigate('/projects')} className="btn btn-secondary"><ArrowLeft className="w-4 h-4" /> Back</button>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm text-[var(--color-green)] font-medium">✓ Saved</span>}
          {isAdmin && (
            <>
              <button onClick={handleDelete} className="btn btn-danger"><Trash2 className="w-4 h-4" /> Delete</button>
              <button onClick={handleSave} disabled={updateProject.isPending} className="btn btn-primary">
                {updateProject.isPending ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save className="w-4 h-4" /> Save</>}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="card p-7 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[var(--color-brand-muted)] flex items-center justify-center flex-shrink-0">
            <FolderKanban className="w-5 h-5 text-[var(--color-brand)]" />
          </div>
          <div className="flex-1">
            {isAdmin ? (
              <input value={title} onChange={e => setTitle(e.target.value)} className="text-2xl font-bold text-[var(--color-text-1)] bg-transparent border-none outline-none w-full" placeholder="Project title" />
            ) : (
              <h1 className="text-2xl font-bold text-[var(--color-text-1)]">{title}</h1>
            )}
            <p className="text-[11px] text-[var(--color-text-3)] mt-1">Created by {project.createdBy.name} · {format(new Date(project.createdAt), 'MMM d, yyyy')}</p>
          </div>
        </div>

        <hr className="border-[var(--color-border-1)]" />

        <div>
          <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-2">Description</label>
          {isAdmin ? (
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Add a description..." className="input min-h-[100px]" />
          ) : (
            <p className="text-sm text-[var(--color-text-2)]">{description || 'No description'}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-[var(--color-text-2)]">Progress</span>
            <span className="text-[var(--color-text-1)] font-semibold tabular-nums">{project.progress}%</span>
          </div>
          <div className="progress-track h-2"><div className="progress-fill" style={{ width: `${project.progress}%` }} /></div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[var(--color-amber-muted)] text-center">
            <p className="text-xl font-bold text-[var(--color-amber)]">{pending}</p>
            <p className="text-[11px] text-[var(--color-text-3)] mt-0.5">Pending</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--color-sky-muted)] text-center">
            <p className="text-xl font-bold text-[var(--color-sky)]">{inProgress}</p>
            <p className="text-[11px] text-[var(--color-text-3)] mt-0.5">In Progress</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--color-green-muted)] text-center">
            <p className="text-xl font-bold text-[var(--color-green)]">{completed}</p>
            <p className="text-[11px] text-[var(--color-text-3)] mt-0.5">Completed</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckSquare className="w-5 h-5 text-[var(--color-brand)]" />
          <h2 className="text-[15px] font-semibold text-[var(--color-text-1)]">Tasks ({projectTasks.length})</h2>
        </div>
        {projectTasks.length === 0 ? (
          <p className="text-sm text-[var(--color-text-3)] text-center py-8">No tasks in this project</p>
        ) : (
          <div className="space-y-1">
            {projectTasks.map(task => (
              <div key={task.id} onClick={() => navigate(`/tasks/${task.id}`)} className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--color-surface-2)] cursor-pointer transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--color-text-1)] truncate">{task.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {task.assignedTo && <span className="text-[11px] text-[var(--color-text-3)]">{task.assignedTo.name}</span>}
                    {task.dueDate && <span className="text-[11px] text-[var(--color-text-3)]">· Due {format(new Date(task.dueDate), 'MMM d')}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 ml-3">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailPage;
