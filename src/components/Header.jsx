import { useEffect, useState } from 'react';

export default function Header({ theme, toggleTheme }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300"
      style={{
        background: theme === 'dark' ? 'rgba(10, 14, 26, 0.85)' : 'rgba(240, 244, 255, 0.85)',
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center text-xl animate-float">
              🛰️
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 pulse-dot" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] bg-clip-text text-transparent">
              ISS & News Dashboard
            </h1>
            <p className={`text-[10px] sm:text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} font-mono`}>
              Real-Time Space Tracker
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Live Clock */}
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono
            ${theme === 'dark' ? 'bg-white/5 text-gray-400' : 'bg-black/5 text-gray-500'}`}>
            <span className="pulse-dot" />
            <span>LIVE</span>
            <span className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>|</span>
            <span>{time.toLocaleTimeString()}</span>
          </div>

          {/* Theme Toggle */}
          <button
            id="theme-toggle"
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-all duration-300 flex items-center
              ${theme === 'dark'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                : 'bg-gradient-to-r from-amber-400 to-orange-400'
              }`}
            aria-label="Toggle theme"
          >
            <div
              className={`absolute w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center text-xs
                ${theme === 'dark' ? 'left-1' : 'left-8'}`}
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
