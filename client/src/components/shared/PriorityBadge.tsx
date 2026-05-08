import React from 'react';
import type { Priority } from '@/types';

const config: Record<Priority, { label: string; bg: string; color: string }> = {
  LOW: { label: 'Low', bg: 'rgba(113,113,122,0.12)', color: '#a1a1aa' },
  MEDIUM: { label: 'Med', bg: 'var(--color-sky-muted)', color: 'var(--color-sky)' },
  HIGH: { label: 'High', bg: 'var(--color-amber-muted)', color: 'var(--color-amber)' },
  URGENT: { label: 'Urgent', bg: 'var(--color-red-muted)', color: 'var(--color-red)' },
};

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const c = config[priority];
  return (
    <span className="badge" style={{ background: c.bg, color: c.color }}>
      {c.label}
    </span>
  );
};

export default PriorityBadge;
