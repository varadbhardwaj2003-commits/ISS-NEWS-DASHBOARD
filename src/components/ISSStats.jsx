import { SkeletonStat } from './SkeletonLoaders';

export default function ISSStats({ position, speed, placeName, loading, theme }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <SkeletonStat key={i} />)}
      </div>
    );
  }

  const stats = [
    {
      label: 'Latitude',
      value: position ? `${position.lat.toFixed(4)}°` : '—',
      icon: '📍',
      color: 'blue',
      sub: position?.lat >= 0 ? 'North' : 'South',
    },
    {
      label: 'Longitude',
      value: position ? `${position.lon.toFixed(4)}°` : '—',
      icon: '🧭',
      color: 'green',
      sub: position?.lon >= 0 ? 'East' : 'West',
    },
    {
      label: 'Speed',
      value: speed ? `${speed.toLocaleString()}` : '—',
      icon: '⚡',
      color: 'purple',
      sub: 'km/h (Haversine)',
    },
    {
      label: 'Location',
      value: placeName || 'Locating...',
      icon: '🌍',
      color: 'orange',
      sub: 'Nearest Place',
      isSmall: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className={`glass-card stat-card ${stat.color} p-5`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-semibold uppercase tracking-wider
              ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              {stat.label}
            </span>
            <span className="text-lg">{stat.icon}</span>
          </div>
          <p className={`font-bold mb-1 font-mono
            ${stat.isSmall ? 'text-sm leading-tight' : 'text-2xl'}
            ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {stat.value}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
            {stat.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
