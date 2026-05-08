export default function SkeletonCard({ className = '', lines = 3, height = 'h-48' }) {
  return (
    <div className={`glass-card p-5 ${height} ${className}`}>
      <div className="skeleton h-4 w-3/4 mb-4 rounded" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-3 mb-3 rounded"
          style={{ width: `${85 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonMap() {
  return (
    <div className="glass-card p-4">
      <div className="skeleton h-5 w-48 mb-4 rounded" />
      <div className="skeleton w-full h-[350px] rounded-xl" />
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="glass-card stat-card blue p-5">
      <div className="skeleton h-3 w-20 mb-3 rounded" />
      <div className="skeleton h-8 w-32 mb-2 rounded" />
      <div className="skeleton h-3 w-24 rounded" />
    </div>
  );
}

export function SkeletonNewsCard() {
  return (
    <div className="glass-card news-card overflow-hidden">
      <div className="skeleton w-full h-44" />
      <div className="p-4">
        <div className="skeleton h-4 w-full mb-3 rounded" />
        <div className="skeleton h-4 w-3/4 mb-3 rounded" />
        <div className="skeleton h-3 w-full mb-2 rounded" />
        <div className="skeleton h-3 w-2/3 mb-4 rounded" />
        <div className="skeleton h-8 w-28 rounded-lg" />
      </div>
    </div>
  );
}
