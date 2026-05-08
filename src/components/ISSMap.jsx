import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { SkeletonMap } from './SkeletonLoaders';

// Custom ISS Icon - SVG satellite design
const issSvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
  <circle cx="32" cy="32" r="28" fill="#1a1a2e" stroke="#00d4ff" stroke-width="2" opacity="0.9"/>
  <circle cx="32" cy="32" r="20" fill="none" stroke="#8b5cf6" stroke-width="1" opacity="0.5"/>
  <rect x="14" y="28" width="36" height="8" rx="2" fill="#00d4ff" opacity="0.9"/>
  <rect x="26" y="20" width="12" height="24" rx="3" fill="#8b5cf6"/>
  <rect x="29" y="23" width="6" height="6" rx="1" fill="#00d4ff"/>
  <circle cx="32" cy="32" r="30" fill="none" stroke="#00d4ff" stroke-width="1" opacity="0.3">
    <animate attributeName="r" from="28" to="36" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`);

const issIcon = new L.Icon({
  iconUrl: `data:image/svg+xml,${issSvg}`,
  iconSize: [48, 48],
  iconAnchor: [24, 24],
});

// Component to recenter map smoothly
function MapUpdater({ position }) {
  const map = useMap();
  const hasSetInitial = useRef(false);

  useEffect(() => {
    if (position) {
      if (!hasSetInitial.current) {
        map.setView([position.lat, position.lon], 3, { animate: false });
        hasSetInitial.current = true;
      } else {
        map.panTo([position.lat, position.lon], { animate: true, duration: 1 });
      }
    }
  }, [position, map]);

  return null;
}

export default function ISSMap({ position, trajectory, loading, theme }) {
  if (loading || !position) return <SkeletonMap />;

  const darkTiles = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
  const lightTiles = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">🗺️</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ISS Trajectory Map
          </h2>
        </div>
        <div className={`flex items-center gap-2 text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          <span className="pulse-dot" />
          <span>Tracking {trajectory.length} positions</span>
        </div>
      </div>
      <MapContainer
        center={[position.lat, position.lon]}
        zoom={3}
        scrollWheelZoom={true}
        style={{ height: '350px', width: '100%', borderRadius: '12px' }}
        attributionControl={false}
      >
        <TileLayer url={theme === 'dark' ? darkTiles : lightTiles} />
        <MapUpdater position={position} />
        <Marker position={[position.lat, position.lon]} icon={issIcon}>
          <Tooltip direction="top" offset={[0, -20]} permanent={false}>
            <div className="text-xs font-mono">
              <strong>ISS Position</strong><br />
              Lat: {position.lat.toFixed(4)}°<br />
              Lon: {position.lon.toFixed(4)}°
            </div>
          </Tooltip>
        </Marker>
        {trajectory.length > 1 && (
          <Polyline
            positions={trajectory}
            pathOptions={{
              color: '#8b5cf6',
              weight: 2.5,
              opacity: 0.7,
              dashArray: '8, 6',
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
