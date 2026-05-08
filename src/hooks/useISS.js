import { useState, useEffect, useRef, useCallback } from 'react';
import { haversineDistance, calculateSpeed } from '../utils/haversine';
import { reverseGeocode } from '../utils/geocoding';

const ISS_POLL_INTERVAL = 15000; // 15 seconds
const MAX_TRAJECTORY = 15;
const MAX_SPEED_HISTORY = 30;

export function useISS() {
  const [position, setPosition] = useState(null);
  const [speed, setSpeed] = useState(0);
  const [placeName, setPlaceName] = useState('Locating...');
  const [trajectory, setTrajectory] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const prevRef = useRef(null);
  const prevTimeRef = useRef(null);

  const fetchISS = useCallback(async () => {
    try {
      const res = await fetch('/api/iss/iss-now.json');
      if (!res.ok) throw new Error('Failed to fetch ISS data');
      const data = await res.json();
      const lat = parseFloat(data.iss_position.latitude);
      const lon = parseFloat(data.iss_position.longitude);
      const now = Date.now() / 1000;

      setPosition({ lat, lon });
      setLoading(false);
      setError(null);

      // Calculate speed using Haversine
      if (prevRef.current && prevTimeRef.current) {
        const dist = haversineDistance(
          prevRef.current.lat,
          prevRef.current.lon,
          lat,
          lon
        );
        const dt = now - prevTimeRef.current;
        const spd = calculateSpeed(dist, dt);
        // ISS typical speed is ~27,600 km/h, filter out anomalies
        if (spd > 0 && spd < 40000) {
          setSpeed(Math.round(spd));
          setSpeedHistory((prev) => {
            const updated = [
              ...prev,
              {
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                speed: Math.round(spd),
              },
            ];
            return updated.slice(-MAX_SPEED_HISTORY);
          });
        }
      }

      prevRef.current = { lat, lon };
      prevTimeRef.current = now;

      // Update trajectory
      setTrajectory((prev) => {
        const updated = [...prev, [lat, lon]];
        return updated.slice(-MAX_TRAJECTORY);
      });

      // Reverse geocode (don't block on this)
      reverseGeocode(lat, lon).then(setPlaceName).catch(() => setPlaceName('Unknown Location'));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchISS();
    const interval = setInterval(fetchISS, ISS_POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchISS]);

  return { position, speed, placeName, trajectory, speedHistory, loading, error };
}
