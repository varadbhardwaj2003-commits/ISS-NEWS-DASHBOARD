const CACHE_KEY = 'iss_dashboard_news_cache';
const CACHE_EXPIRY = 15 * 60 * 1000; // 15 minutes in ms

/**
 * Get cached news articles if they exist and haven't expired
 */
export function getCachedNews() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_EXPIRY) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
}

/**
 * Cache news articles with current timestamp
 */
export function setCachedNews(articles) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data: articles, timestamp: Date.now() })
    );
  } catch (e) {
    console.warn('Failed to cache news:', e);
  }
}
