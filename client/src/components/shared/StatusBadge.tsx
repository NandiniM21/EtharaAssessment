import React from 'react';
import type { TaskStatus } from '@/types';

const config: Record<TaskStatus, { label: string; bg: string; color: string }> = {
  PENDING: { label: 'Pending', bg: 'var(--color-amber-muted)', color: 'var(--color-amber)' },
  IN_PROGRESS: { label: 'In Progress', bg: 'var(--color-sky-muted)', color: 'var(--color-sky)' },
  COMPLETED: { label: 'Done', bg: 'var(--color-green-muted)', color: 'var(--color-green)' },
};

const StatusBadge: React.FC<{ status: TaskStatus }> = ({ status }) => {
  const c = config[status];
  return (
    <span className="badge" style={{ background: c.bg, color: c.color }}>
      {c.label}
    </span>
  );
};

export default StatusBadge;
