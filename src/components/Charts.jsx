import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import SkeletonCard from './SkeletonLoaders';

const PIE_COLORS = ['#00d4ff', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#f43f5e', '#14b8a6'];

export function SpeedChart({ speedHistory, loading, theme }) {
  if (loading || speedHistory.length === 0) {
    return (
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">📈</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ISS Speed Trend
          </h2>
        </div>
        {loading ? (
          <div className="skeleton w-full h-[250px] rounded-xl" />
        ) : (
          <div className={`flex items-center justify-center h-[250px] text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
            <p>Collecting speed data... (updates every 15s)</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">📈</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ISS Speed Trend
          </h2>
        </div>
        <span className={`text-xs font-mono ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          Last {speedHistory.length} measurements
        </span>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={speedHistory}>
          <defs>
            <linearGradient id="speedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'}
          />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: theme === 'dark' ? '#6b7280' : '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: theme === 'dark' ? '#6b7280' : '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              background: theme === 'dark' ? 'rgba(17,24,39,0.95)' : 'rgba(255,255,255,0.95)',
              border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
              borderRadius: '8px',
              fontSize: '12px',
              color: theme === 'dark' ? '#e2e8f0' : '#1e293b',
            }}
            formatter={(value) => [`${value.toLocaleString()} km/h`, 'Speed']}
          />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#00d4ff"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4, fill: '#00d4ff', stroke: '#fff', strokeWidth: 2 }}
            fill="url(#speedGradient)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function NewsDistributionChart({ sourceDistribution, loading, theme }) {
  if (loading || sourceDistribution.length === 0) {
    return (
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">📊</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            News Distribution
          </h2>
        </div>
        <div className="skeleton w-full h-[250px] rounded-xl" />
      </div>
    );
  }

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">📊</span>
        <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          News by Source
        </h2>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={sourceDistribution}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {sourceDistribution.map((_, index) => (
              <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: theme === 'dark' ? 'rgba(17,24,39,0.95)' : 'rgba(255,255,255,0.95)',
              border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
              borderRadius: '8px',
              fontSize: '12px',
              color: theme === 'dark' ? '#e2e8f0' : '#1e293b',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '11px', color: theme === 'dark' ? '#9ca3af' : '#6b7280' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
