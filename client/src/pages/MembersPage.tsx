import React from 'react';
import { useMembers } from '@/hooks/useMembers';
import { Users, CheckSquare, Clock } from 'lucide-react';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#38bdf8'];

const MembersPage: React.FC = () => {
  const { data: members, isLoading } = useMembers();

  return (
    <div className="animate-enter space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-1)]">Members</h1>
        <p className="text-sm text-[var(--color-text-3)] mt-1">{members?.length || 0} team members</p>
      </div>

      {isLoading ? <LoadingSkeleton count={6} /> : !members?.length ? (
        <EmptyState title="No members yet" description="Members will appear here once they register." icon={<Users className="w-8 h-8 text-[var(--color-text-3)]" />} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((member, i) => {
            const color = COLORS[member.name.charCodeAt(0) % COLORS.length];
            return (
              <div key={member.id} className={`card p-5 animate-enter stagger-${Math.min(i + 1, 6)}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar w-10 h-10 rounded-xl text-sm" style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}>
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-[var(--color-text-1)] truncate">{member.name}</h3>
                    <p className="text-[11px] text-[var(--color-text-3)] truncate">{member.email}</p>
                  </div>
                  <span className="badge" style={{ background: member.role === 'ADMIN' ? 'var(--color-red-muted)' : 'var(--color-sky-muted)', color: member.role === 'ADMIN' ? 'var(--color-red)' : 'var(--color-sky)' }}>
                    {member.role}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--color-surface-2)]">
                    <CheckSquare className="w-4 h-4 text-[var(--color-green)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-text-1)]">{member.completedCount}</p>
                      <p className="text-[10px] text-[var(--color-text-3)]">Done</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--color-surface-2)]">
                    <Clock className="w-4 h-4 text-[var(--color-amber)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-text-1)]">{member.taskCount - member.completedCount}</p>
                      <p className="text-[10px] text-[var(--color-text-3)]">Active</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MembersPage;
