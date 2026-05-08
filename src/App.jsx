import { useState, useEffect } from 'react';
import Header from './components/Header';
import ISSStats from './components/ISSStats';
import ISSMap from './components/ISSMap';
import AstronautPanel from './components/AstronautPanel';
import NewsSection from './components/NewsSection';
import { SpeedChart, NewsDistributionChart } from './components/Charts';
import Chatbot from './components/Chatbot';
import { useISS } from './hooks/useISS';
import { useAstronauts } from './hooks/useAstronauts';
import { useNews } from './hooks/useNews';
import { useChatbot } from './hooks/useChatbot';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('iss_dashboard_theme') || 'dark';
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('iss_dashboard_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  // Data hooks
  const iss = useISS();
  const astro = useAstronauts();
  const news = useNews();

  // Chatbot hook — pass current data for context
  const chatbot = useChatbot(
    { position: iss.position, speed: iss.speed, placeName: iss.placeName },
    news.allArticles
  );

  return (
    <div className={`min-h-screen ${theme}`}>
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Section 1: ISS Stats */}
        <section id="iss-stats">
          <ISSStats
            position={iss.position}
            speed={iss.speed}
            placeName={iss.placeName}
            loading={iss.loading}
            theme={theme}
          />
        </section>

        {/* Section 2: Map + Astronauts */}
        <section id="map-astronauts" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ISSMap
              position={iss.position}
              trajectory={iss.trajectory}
              loading={iss.loading}
              theme={theme}
            />
          </div>
          <div>
            <AstronautPanel
              astronauts={astro.astronauts}
              count={astro.count}
              loading={astro.loading}
              theme={theme}
            />
          </div>
        </section>

        {/* Section 3: Charts */}
        <section id="charts" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpeedChart
            speedHistory={iss.speedHistory}
            loading={iss.loading}
            theme={theme}
          />
          <NewsDistributionChart
            sourceDistribution={news.sourceDistribution}
            loading={news.loading}
            theme={theme}
          />
        </section>

        {/* Section 4: News */}
        <section id="news">
          <NewsSection
            articles={news.articles}
            totalPages={news.totalPages}
            page={news.page}
            setPage={news.setPage}
            searchQuery={news.searchQuery}
            setSearchQuery={news.setSearchQuery}
            sortBy={news.sortBy}
            setSortBy={news.setSortBy}
            loading={news.loading}
            theme={theme}
          />
        </section>

        {/* Footer */}
        <footer className={`text-center py-6 text-xs ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>
          <p>ISS & News Dashboard • Built with React, Leaflet, Recharts & Mistral AI</p>
          <p className="mt-1">Data from Open Notify API • Updated every 15 seconds</p>
        </footer>
      </main>

      {/* Chatbot Overlay */}
      <Chatbot
        messages={chatbot.messages}
        isTyping={chatbot.isTyping}
        sendMessage={chatbot.sendMessage}
        clearChat={chatbot.clearChat}
        theme={theme}
      />
    </div>
  );
}
