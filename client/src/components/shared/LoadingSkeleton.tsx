import React from 'react';

interface Props {
  type?: 'card' | 'row' | 'stat';
  count?: number;
}

const LoadingSkeleton: React.FC<Props> = ({ type = 'card', count = 3 }) => {
  if (type === 'stat') {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton h-28" />
        ))}
      </div>
    );
  }

  if (type === 'row') {
    return (
      <div className="space-y-3">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="skeleton h-14" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="skeleton h-40" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
