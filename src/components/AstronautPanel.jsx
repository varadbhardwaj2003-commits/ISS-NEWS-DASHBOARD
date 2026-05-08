import SkeletonCard from './SkeletonLoaders';

const craftColors = {
  ISS: 'from-[#00d4ff] to-[#0ea5e9]',
  'Tiangong': 'from-[#f59e0b] to-[#ef4444]',
  'default': 'from-[#8b5cf6] to-[#ec4899]',
};

const craftEmojis = {
  ISS: '🛰️',
  'Tiangong': '🚀',
  'default': '✨',
};

export default function AstronautPanel({ astronauts, count, loading, theme }) {
  if (loading) return <SkeletonCard lines={6} height="h-auto" />;

  // Group by craft
  const byCraft = {};
  astronauts.forEach((a) => {
    if (!byCraft[a.craft]) byCraft[a.craft] = [];
    byCraft[a.craft].push(a.name);
  });

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">👨‍🚀</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            People in Space
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-2xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] bg-clip-text text-transparent`}>
            {count}
          </span>
          <span className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>total</span>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(byCraft).map(([craft, names]) => (
          <div key={craft}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${craftColors[craft] || craftColors.default}`}>
                {craftEmojis[craft] || craftEmojis.default} {craft}
              </span>
              <span className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                {names.length} crew
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {names.map((name) => (
                <div
                  key={name}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
                    ${theme === 'dark'
                      ? 'bg-white/[0.03] hover:bg-white/[0.06] text-gray-300'
                      : 'bg-black/[0.02] hover:bg-black/[0.04] text-gray-700'
                    }`}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] flex items-center justify-center text-[10px] text-white font-bold">
                    {name.charAt(0)}
                  </div>
                  <span className="font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
