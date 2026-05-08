import React from 'react';

interface Props {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

const EmptyState: React.FC<Props> = ({ title, description, icon, action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    {icon && <div className="mb-4 opacity-40">{icon}</div>}
    <h3 className="text-base font-semibold text-[var(--color-text-1)] mb-1">{title}</h3>
    <p className="text-sm text-[var(--color-text-3)] mb-5 max-w-xs">{description}</p>
    {action}
  </div>
);

export default EmptyState;
