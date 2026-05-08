import { useState, useEffect } from 'react';

export function useAstronauts() {
  const [astronauts, setAstronauts] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAstronauts() {
      try {
        const res = await fetch('/api/iss/astros.json');
        if (!res.ok) throw new Error('Failed to fetch astronaut data');
        const data = await res.json();
        setAstronauts(data.people || []);
        setCount(data.number || 0);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
    fetchAstronauts();
  }, []);

  return { astronauts, count, loading, error };
}
