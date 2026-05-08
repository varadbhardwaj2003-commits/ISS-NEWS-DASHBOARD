/**
 * Reverse geocode coordinates to get nearest place/ocean name
 * Uses free Nominatim API with ocean fallback
 */
export async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=6&accept-language=en`,
      {
        headers: { 'User-Agent': 'ISS-Dashboard/1.0' },
      }
    );
    if (!res.ok) throw new Error('Geocoding failed');
    const data = await res.json();
    if (data.display_name) {
      // Shorten the name
      const parts = data.display_name.split(', ');
      return parts.length > 2
        ? `${parts[0]}, ${parts[parts.length - 1]}`
        : data.display_name;
    }
    return getOceanName(lat, lon);
  } catch {
    return getOceanName(lat, lon);
  }
}

/**
 * Determine which ocean the coordinates are over based on rough boundaries
 */
function getOceanName(lat, lon) {
  const latN = parseFloat(lat);
  const lonN = parseFloat(lon);

  // Arctic Ocean
  if (latN > 66) return '🌊 Arctic Ocean';
  // Southern Ocean
  if (latN < -60) return '🌊 Southern Ocean';
  // Atlantic Ocean
  if (lonN > -80 && lonN < 0 && latN > -60 && latN < 66) return '🌊 Atlantic Ocean';
  if (lonN > 0 && lonN < 20 && latN > -35 && latN < 66) return '🌊 Atlantic Ocean';
  // Indian Ocean
  if (lonN > 20 && lonN < 147 && latN > -60 && latN < 30) return '🌊 Indian Ocean';
  // Pacific Ocean
  if (lonN > 100 && lonN <= 180 && latN > -60 && latN < 66) return '🌊 Pacific Ocean';
  if (lonN >= -180 && lonN < -80 && latN > -60 && latN < 66) return '🌊 Pacific Ocean';

  return '🌊 Over Ocean';
}
