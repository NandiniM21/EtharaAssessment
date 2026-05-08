import React, { useState, useMemo, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '@/hooks/useTasks';
import { useProjects } from '@/hooks/useProjects';
import { useMembers } from '@/hooks/useMembers';
import { DndContext, DragOverlay, closestCenter, PointerSensor, KeyboardSensor, useSensor, useSensors, type DragStartEvent, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Plus, X, GripVertical, CalendarDays, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '@/components/shared/StatusBadge';
import PriorityBadge from '@/components/shared/PriorityBadge';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import type { Task, TaskStatus, Priority } from '@/types';
import { format } from 'date-fns';

const STATUSES: TaskStatus[] = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

const SortableTaskCard: React.FC<{ task: Task; isAdmin: boolean; onDelete: (id: string) => void; onClick: (id: string) => void }> = ({ task, isAdmin, onDelete, onClick }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id, data: { type: 'task', status: task.status } });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="task-card mb-3" onClick={() => onClick(task.id)}>
      <div className="flex items-start gap-2">
        <button {...attributes} {...listeners} className="mt-1 text-[var(--color-text-3)] hover:text-[var(--color-text-2)] cursor-grab active:cursor-grabbing" onClick={e => e.stopPropagation()}>
          <GripVertical className="w-4 h-4" />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-[var(--color-text-1)] truncate pr-2">{task.title}</p>
            {isAdmin && (
              <button onClick={e => { e.stopPropagation(); onDelete(task.id); }} className="p-1 rounded hover:bg-[var(--color-red-muted)] flex-shrink-0">
                <Trash2 className="w-3 h-3 text-[var(--color-red)]" />
              </button>
            )}
          </div>
          {task.description && <p className="text-xs text-[var(--color-text-3)] mt-1 line-clamp-2">{task.description}</p>}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <PriorityBadge priority={task.priority} />
            {task.dueDate && (
              <span className="badge" style={{ background: 'rgba(113,113,122,0.12)', color: '#a1a1aa' }}>
                <CalendarDays className="w-3 h-3" />
                {format(new Date(task.dueDate), 'MMM d')}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-[var(--color-border-1)]">
            <span className="text-[11px] text-[var(--color-text-3)]">{task.project.title}</span>
            {task.assignedTo && (
              <div className="avatar w-6 h-6 text-[10px] rounded-md" style={{ background: 'linear-gradient(135deg, var(--color-brand), #8b5cf6)' }}>
                {task.assignedTo.name.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const KanbanColumn: React.FC<{ status: TaskStatus; label: string; tasks: Task[]; isAdmin: boolean; onDelete: (id: string) => void; onTaskClick: (id: string) => void }> = ({ status, label, tasks, isAdmin, onDelete, onTaskClick }) => {
  const { setNodeRef, isOver } = useDroppable({ id: status, data: { type: 'column', status } });
  const taskIds = tasks.map(t => t.id);
  const colors: Record<TaskStatus, string> = { PENDING: 'var(--color-amber)', IN_PROGRESS: 'var(--color-sky)', COMPLETED: 'var(--color-green)' };

  return (
    <div ref={setNodeRef} className={`kanban-column ${isOver ? 'drag-over' : ''}`}>
      <div className="flex items-center gap-3 mb-4 px-1">
        <div className="w-2 h-2 rounded-full" style={{ background: colors[status] }} />
        <h3 className="text-sm font-semibold text-[var(--color-text-1)]">{label}</h3>
        <span className="text-[11px] text-[var(--color-text-3)] bg-[var(--color-surface-3)] px-2 py-0.5 rounded-full">{tasks.length}</span>
      </div>
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        {tasks.map(task => (
          <SortableTaskCard key={task.id} task={task} isAdmin={isAdmin} onDelete={onDelete} onClick={onTaskClick} />
        ))}
      </SortableContext>
      {tasks.length === 0 && <div className="text-center py-12 text-xs text-[var(--color-text-3)]">Drop tasks here</div>}
    </div>
  );
};

const TasksPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';
  const { data: tasks, isLoading } = useTasks();
  const { data: projects } = useProjects();
  const { data: members } = useMembers();
  const updateTask = useUpdateTask();
  const createTask = useCreateTask();
  const deleteTask = useDeleteTask();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', priority: 'MEDIUM' as Priority, projectId: '', assignedToId: '', dueDate: '' });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }), useSensor(KeyboardSensor));
  const columns: { status: TaskStatus; label: string }[] = [{ status: 'PENDING', label: 'Pending' }, { status: 'IN_PROGRESS', label: 'In Progress' }, { status: 'COMPLETED', label: 'Completed' }];

  const tasksByStatus = useMemo(() => {
    const g: Record<TaskStatus, Task[]> = { PENDING: [], IN_PROGRESS: [], COMPLETED: [] };
    tasks?.forEach(t => g[t.status]?.push(t));
    return g;
  }, [tasks]);

  const handleDragStart = (e: DragStartEvent) => { const t = tasks?.find(x => x.id === e.active.id); if (t) setActiveTask(t); };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = e;
    if (!over) return;
    const taskId = String(active.id);
    const task = tasks?.find(t => t.id === taskId);
    if (!task) return;
    let newStatus: TaskStatus | null = null;
    if (STATUSES.includes(String(over.id) as TaskStatus)) newStatus = String(over.id) as TaskStatus;
    else if (over.data?.current?.status && STATUSES.includes(over.data.current.status)) newStatus = over.data.current.status as TaskStatus;
    else { const ot = tasks?.find(t => t.id === String(over.id)); if (ot) newStatus = ot.status; }
    if (newStatus && task.status !== newStatus) updateTask.mutate({ id: taskId, data: { status: newStatus } });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTask.mutateAsync({ title: form.title, description: form.description || undefined, priority: form.priority, projectId: form.projectId, assignedToId: form.assignedToId || undefined, dueDate: form.dueDate || undefined });
    setForm({ title: '', description: '', priority: 'MEDIUM', projectId: '', assignedToId: '', dueDate: '' });
    setShowModal(false);
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-1)]">Tasks</h1>
          <p className="text-sm text-[var(--color-text-3)] mt-1">{tasks?.length || 0} tasks total</p>
        </div>
        {isAdmin && <button onClick={() => setShowModal(true)} className="btn btn-primary"><Plus className="w-4 h-4" /> New Task</button>}
      </div>

      {isLoading ? <LoadingSkeleton count={3} /> : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {columns.map(col => <KanbanColumn key={col.status} status={col.status} label={col.label} tasks={tasksByStatus[col.status]} isAdmin={isAdmin} onDelete={id => deleteTask.mutate(id)} onTaskClick={id => navigate(`/tasks/${id}`)} />)}
          </div>
          <DragOverlay>
            {activeTask && (
              <div className="task-card w-80 shadow-2xl rotate-2">
                <p className="text-sm font-medium text-[var(--color-text-1)]">{activeTask.title}</p>
                <div className="flex gap-2 mt-2"><PriorityBadge priority={activeTask.priority} /><StatusBadge status={activeTask.status} /></div>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--color-text-1)]">Create Task</h2>
              <button onClick={() => setShowModal(false)} className="btn-ghost p-2"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Title</label>
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input" required />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="input" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Project</label>
                  <select value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })} className="input" required>
                    <option value="">Select project</option>
                    {projects?.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Priority</label>
                  <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as Priority })} className="input">
                    <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="URGENT">Urgent</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Assign To</label>
                  <select value={form.assignedToId} onChange={e => setForm({ ...form, assignedToId: e.target.value })} className="input">
                    <option value="">Unassigned</option>
                    {members?.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[var(--color-text-2)] mb-1.5">Due Date</label>
                  <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className="input" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={createTask.isPending} className="btn btn-primary flex-1">
                  {createTask.isPending ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
