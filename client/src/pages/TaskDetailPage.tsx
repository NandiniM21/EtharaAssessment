import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTasks, useUpdateTask, useDeleteTask } from '@/hooks/useTasks';
import { useProjects } from '@/hooks/useProjects';
import { useMembers } from '@/hooks/useMembers';
import { ArrowLeft, Save, Trash2, CalendarDays, User, FolderKanban, Flag, Activity } from 'lucide-react';
import StatusBadge from '@/components/shared/StatusBadge';
import PriorityBadge from '@/components/shared/PriorityBadge';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import type { TaskStatus, Priority } from '@/types';
import { format } from 'date-fns';

const TaskDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const { data: tasks, isLoading } = useTasks();
  const { data: projects } = useProjects();
  const { data: members } = useMembers();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const task = tasks?.find(t => t.id === id);

  const [form, setForm] = useState({ title: '', description: '', status: 'PENDING' as TaskStatus, priority: 'MEDIUM' as Priority, projectId: '', assignedToId: '', dueDate: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (task) setForm({ title: task.title, description: task.description || '', status: task.status, priority: task.priority, projectId: task.projectId, assignedToId: task.assignedToId || '', dueDate: task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '' });
  }, [task]);

  const handleSave = async () => {
    if (!id) return;
    const data: any = { status: form.status };
    if (isAdmin) { data.title = form.title; data.description = form.description || undefined; data.priority = form.priority; data.projectId = form.projectId; data.assignedToId = form.assignedToId || null; data.dueDate = form.dueDate || null; }
    await updateTask.mutateAsync({ id, data });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = async () => { if (!id) return; await deleteTask.mutateAsync(id); navigate('/tasks'); };

  if (isLoading) return <div className="p-8"><LoadingSkeleton type="row" count={6} /></div>;
  if (!task) return (
    <div className="animate-enter p-8 text-center">
      <p className="text-[var(--color-text-3)]">Task not found</p>
      <button onClick={() => navigate('/tasks')} className="btn btn-primary mt-4"><ArrowLeft className="w-4 h-4" /> Back</button>
    </div>
  );

  return (
    <div className="animate-enter max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <button onClick={() => navigate('/tasks')} className="btn btn-secondary"><ArrowLeft className="w-4 h-4" /> Back</button>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm text-[var(--color-green)] font-medium">✓ Saved</span>}
          {isAdmin && <button onClick={handleDelete} className="btn btn-danger"><Trash2 className="w-4 h-4" /> Delete</button>}
          <button onClick={handleSave} disabled={updateTask.isPending} className="btn btn-primary">
            {updateTask.isPending ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save className="w-4 h-4" /> Save</>}
          </button>
        </div>
      </div>

      <div className="card p-7 space-y-6">
        <div>
          {isAdmin ? (
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="text-2xl font-bold text-[var(--color-text-1)] bg-transparent border-none outline-none w-full" placeholder="Task title" />
          ) : (
            <h1 className="text-2xl font-bold text-[var(--color-text-1)]">{form.title}</h1>
          )}
          <div className="flex items-center gap-3 mt-3">
            <StatusBadge status={form.status} />
            <PriorityBadge priority={form.priority} />
            <span className="text-[11px] text-[var(--color-text-3)]">Created {format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
          </div>
        </div>

        <hr className="border-[var(--color-border-1)]" />

        <div>
          <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><Activity className="w-4 h-4" /> Description</label>
          {isAdmin ? (
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Add a description..." className="input min-h-[100px]" />
          ) : (
            <p className="text-sm text-[var(--color-text-2)]">{form.description || 'No description'}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><Activity className="w-4 h-4" /> Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as TaskStatus })} className="input">
              <option value="PENDING">Pending</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option>
            </select>
          </div>
          <div>
            <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><Flag className="w-4 h-4" /> Priority</label>
            {isAdmin ? (
              <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as Priority })} className="input">
                <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="URGENT">Urgent</option>
              </select>
            ) : <div className="input opacity-70"><PriorityBadge priority={form.priority} /></div>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><FolderKanban className="w-4 h-4" /> Project</label>
            {isAdmin ? (
              <select value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })} className="input">
                {projects?.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
              </select>
            ) : <div className="input opacity-70">{task.project.title}</div>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><User className="w-4 h-4" /> Assigned To</label>
            {isAdmin ? (
              <select value={form.assignedToId} onChange={e => setForm({ ...form, assignedToId: e.target.value })} className="input">
                <option value="">Unassigned</option>
                {members?.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            ) : <div className="input opacity-70">{task.assignedTo?.name || 'Unassigned'}</div>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-2)] mb-2"><CalendarDays className="w-4 h-4" /> Due Date</label>
            {isAdmin ? (
              <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className="input" />
            ) : <div className="input opacity-70">{form.dueDate ? format(new Date(form.dueDate), 'MMM d, yyyy') : 'No due date'}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailPage;
