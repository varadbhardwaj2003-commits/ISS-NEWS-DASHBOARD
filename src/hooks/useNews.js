import { useState, useEffect, useMemo } from 'react';
import { getCachedNews, setCachedNews } from '../utils/newsCache';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export function useNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'source'
  const [page, setPage] = useState(0);
  const ARTICLES_PER_PAGE = 5;

  useEffect(() => {
    async function fetchNews() {
      // Check cache first
      const cached = getCachedNews();
      if (cached) {
        setArticles(cached);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/news/v2/everything?q=space+OR+ISS+OR+NASA&pageSize=10&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`
        );
        if (!res.ok) {
          // Fallback to mock data if API fails
          setArticles(getMockArticles());
          setLoading(false);
          return;
        }
        const data = await res.json();
        const fetched = data.articles || [];
        setArticles(fetched);
        setCachedNews(fetched);
        setLoading(false);
      } catch (err) {
        console.warn('News API error, using mock data:', err);
        setArticles(getMockArticles());
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredArticles = useMemo(() => {
    let result = [...articles];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          (a.title && a.title.toLowerCase().includes(q)) ||
          (a.description && a.description.toLowerCase().includes(q)) ||
          (a.source?.name && a.source.name.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'date') {
      result.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    } else if (sortBy === 'source') {
      result.sort((a, b) => (a.source?.name || '').localeCompare(b.source?.name || ''));
    }

    return result;
  }, [articles, searchQuery, sortBy]);

  const paginatedArticles = useMemo(() => {
    const start = page * ARTICLES_PER_PAGE;
    return filteredArticles.slice(start, start + ARTICLES_PER_PAGE);
  }, [filteredArticles, page]);

  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);

  // Distribution by source for chart
  const sourceDistribution = useMemo(() => {
    const map = {};
    articles.forEach((a) => {
      const name = a.source?.name || 'Unknown';
      map[name] = (map[name] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [articles]);

  return {
    articles: paginatedArticles,
    allArticles: articles,
    totalPages,
    page,
    setPage,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    sourceDistribution,
    loading,
    error,
  };
}

function getMockArticles() {
  return [
    {
      title: 'NASA Announces New ISS Research Initiative',
      source: { name: 'NASA News' },
      author: 'Dr. Sarah Johnson',
      publishedAt: '2026-05-08T10:00:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400',
      description: 'NASA has unveiled a groundbreaking research program aboard the International Space Station, focusing on microgravity effects on human biology and advanced materials science.',
      url: 'https://nasa.gov',
      category: 'Space',
    },
    {
      title: 'SpaceX Dragon Successfully Docks with ISS',
      source: { name: 'Space.com' },
      author: 'Mike Chen',
      publishedAt: '2026-05-07T14:30:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=400',
      description: 'The latest SpaceX Cargo Dragon spacecraft has successfully docked with the International Space Station, delivering supplies and scientific experiments.',
      url: 'https://space.com',
      category: 'Missions',
    },
    {
      title: 'Astronauts Complete Historic 8-Hour Spacewalk',
      source: { name: 'Reuters' },
      author: 'Jane Williams',
      publishedAt: '2026-05-06T08:15:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400',
      description: 'Two astronauts aboard the ISS completed a record-breaking 8-hour spacewalk to upgrade the station\'s solar arrays and install new communication equipment.',
      url: 'https://reuters.com',
      category: 'Spacewalks',
    },
    {
      title: 'International Collaboration Expands on Space Station',
      source: { name: 'ESA' },
      author: 'Dr. Hans Mueller',
      publishedAt: '2026-05-05T16:45:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=400',
      description: 'The European Space Agency has signed new agreements expanding international collaboration on the ISS, including joint research projects with emerging space nations.',
      url: 'https://esa.int',
      category: 'Collaboration',
    },
    {
      title: 'New Space Tourism Module Planned for ISS',
      source: { name: 'BBC Science' },
      author: 'Tom Parker',
      publishedAt: '2026-05-04T12:00:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=400',
      description: 'Plans have been revealed for a new commercial module to be attached to the ISS, designed specifically for space tourism and private astronaut missions.',
      url: 'https://bbc.com/science',
      category: 'Tourism',
    },
    {
      title: 'Breakthrough in Microgravity Plant Growth Research',
      source: { name: 'Nature' },
      author: 'Dr. Lisa Park',
      publishedAt: '2026-05-03T09:30:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1446941611757-91d2c3bd3d45?w=400',
      description: 'Scientists aboard the ISS have achieved a breakthrough in growing crops in microgravity, paving the way for sustainable food production on future deep space missions.',
      url: 'https://nature.com',
      category: 'Research',
    },
    {
      title: 'ISS Orbit Adjusted to Avoid Space Debris',
      source: { name: 'AP News' },
      author: 'Chris Anderson',
      publishedAt: '2026-05-02T18:20:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=400',
      description: 'Mission controllers at NASA performed an orbital adjustment maneuver for the ISS to avoid a potential collision with a piece of tracked space debris.',
      url: 'https://apnews.com',
      category: 'Operations',
    },
    {
      title: 'Robotic Arm Technology Upgraded on Space Station',
      source: { name: 'TechCrunch' },
      author: 'Emily Ross',
      publishedAt: '2026-05-01T11:10:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1485846029027-0373ef758078?w=400',
      description: 'The Canadarm3 robotic system received a major software upgrade enabling more autonomous operations for cargo capture and station maintenance.',
      url: 'https://techcrunch.com',
      category: 'Technology',
    },
    {
      title: 'Record Number of Experiments Running on ISS',
      source: { name: 'Scientific American' },
      author: 'Prof. James Liu',
      publishedAt: '2026-04-30T15:00:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      description: 'The International Space Station is currently hosting a record 300+ simultaneous experiments spanning biology, physics, Earth observation, and technology demonstrations.',
      url: 'https://scientificamerican.com',
      category: 'Research',
    },
    {
      title: 'Next Crew Rotation Scheduled for ISS Mission',
      source: { name: 'CNN Space' },
      author: 'Rachel Green',
      publishedAt: '2026-04-29T07:45:00Z',
      urlToImage: 'https://images.unsplash.com/photo-1460186136353-977e9d6085a1?w=400',
      description: 'The next ISS crew rotation mission has been confirmed, with four astronauts from three different countries set to launch aboard a Crew Dragon spacecraft.',
      url: 'https://cnn.com/space',
      category: 'Missions',
    },
  ];
}
