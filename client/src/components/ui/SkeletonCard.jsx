export function SkeletonCard({ className = '' }) {
  return (
    <div className={`glass-card p-md rounded-xl min-h-[220px] animate-pulse ${className}`}>
      <div className="h-4 w-24 bg-surface-container rounded mb-sm" />
      <div className="h-8 w-32 bg-surface-container rounded mb-md" />
      <div className="h-12 w-full bg-surface-container rounded" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="glass-card rounded-xl overflow-hidden animate-pulse">
      <div className="h-10 bg-surface-container-low border-b border-outline-variant" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 border-b border-outline-variant bg-surface-container-lowest/50" />
      ))}
    </div>
  );
}
