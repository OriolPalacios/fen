import { FALLBACK_WEATHER } from '../data/defaults';
import type { MypeProfile, WeatherData } from '../types';

const CUSCO_COORDS = {
  latitude: -13.5319,
  longitude: -71.9675,
  label: 'Cusco, Perú',
};

function wmoToSpanish(code: number): string {
  if (code === 0) return 'Despejado';
  if (code === 1) return 'Mayormente despejado';
  if (code === 2) return 'Parcialmente nublado';
  if (code === 3) return 'Nublado';
  if (code === 45 || code === 48) return 'Neblina';
  if (code >= 51 && code <= 57) return 'Llovizna';
  if (code >= 61 && code <= 67) return 'Lluvia';
  if (code >= 71 && code <= 77) return 'Nieve / aguanieve';
  if (code >= 80 && code <= 82) return 'Chubascos';
  if (code >= 95) return 'Tormenta eléctrica';
  return 'Variable';
}

function degToCompass(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  const idx = Math.round(((deg % 360) / 45)) % 8;
  return dirs[idx] || 'SE';
}

function formatDayShort(dateStr: string, index: number): string {
  if (index === 0) return 'Hoy';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const label = dt.toLocaleDateString('es-PE', { weekday: 'short' });
    return label.charAt(0).toUpperCase() + label.slice(1).replace('.', '');
  } catch {
    return dateStr;
  }
}

async function resolveCoordinates(
  profile: MypeProfile
): Promise<{ latitude: number; longitude: number; label: string }> {
  const cleanDistrict =
    profile.district && profile.district !== 'Sin dato' ? profile.district.trim() : '';
  const cleanProvince =
    profile.province && profile.province !== 'Sin dato' ? profile.province.trim() : 'Cusco';

  const query = cleanDistrict || cleanProvince;
  if (!query || query.toLowerCase() === 'cusco') {
    return CUSCO_COORDS;
  }

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=5&language=es&format=json`;
    const res = await fetch(url);
    if (!res.ok) return CUSCO_COORDS;
    const json = await res.json();
    const results = Array.isArray(json?.results) ? json.results : [];
    const peruMatch =
      results.find(
        (r: { country_code?: string; admin1?: string }) =>
          r.country_code === 'PE' &&
          (r.admin1?.toLowerCase().includes('cusco') ?? true)
      ) || results.find((r: { country_code?: string }) => r.country_code === 'PE');

    if (peruMatch) {
      return {
        latitude: peruMatch.latitude,
        longitude: peruMatch.longitude,
        label: `${peruMatch.name}, Cusco`,
      };
    }
  } catch {
    // Fallback to Cusco coordinates
  }
  return CUSCO_COORDS;
}

export async function fetchCuscoWeather(profile: MypeProfile): Promise<WeatherData> {
  try {
    const coords = await resolveCoordinates(profile);
    const params = new URLSearchParams({
      latitude: String(coords.latitude),
      longitude: String(coords.longitude),
      current:
        'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_direction_10m,weather_code',
      hourly: 'temperature_2m,precipitation_probability,precipitation',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'America/Lima',
      forecast_days: '7',
    });

    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
    if (!res.ok) {
      throw new Error(`Open-Meteo HTTP ${res.status}`);
    }
    const data = await res.json();

    const current = data.current ?? {};
    const hourly = data.hourly ?? {};
    const daily = data.daily ?? {};

    const hourlyTimes: string[] = hourly.time ?? [];
    const hourlyTemps: number[] = hourly.temperature_2m ?? [];
    const hourlyProbs: number[] = hourly.precipitation_probability ?? [];
    const hourlyPrecip: number[] = hourly.precipitation ?? [];

    // Find current hour index or start at 0, sample 8 points every 3 hours
    const nowIsoHour = new Date().toISOString().slice(0, 13);
    let startIdx = hourlyTimes.findIndex((t) => t.slice(0, 13) >= nowIsoHour);
    if (startIdx < 0) startIdx = 0;

    const hourly24 = [];
    for (let i = 0; i < 8; i++) {
      const idx = Math.min(startIdx + i * 3, hourlyTimes.length - 1);
      if (idx >= 0 && hourlyTimes[idx]) {
        const hh = hourlyTimes[idx].slice(11, 13);
        hourly24.push({
          hourLabel: `${hh} h`,
          temp: Math.round(hourlyTemps[idx] ?? 18),
          precipProb: Math.round(hourlyProbs[idx] ?? 0),
          precipMm: Number((hourlyPrecip[idx] ?? 0).toFixed(1)),
        });
      }
    }

    const dailyTimes: string[] = daily.time ?? [];
    const dailyMax: number[] = daily.temperature_2m_max ?? [];
    const dailyMin: number[] = daily.temperature_2m_min ?? [];
    const dailyPrecip: number[] = daily.precipitation_sum ?? [];
    const dailyCodes: number[] = daily.weather_code ?? [];

    const daily7 = dailyTimes.map((dateStr, idx) => ({
      date: dateStr,
      dayShort: formatDayShort(dateStr, idx),
      tempMax: Math.round(dailyMax[idx] ?? 20),
      tempMin: Math.round(dailyMin[idx] ?? 7),
      precipMm: Number((dailyPrecip[idx] ?? 0).toFixed(1)),
      weatherCode: dailyCodes[idx] ?? 2,
    }));

    return {
      locationLabel: coords.label,
      updatedAt: new Date().toISOString(),
      current: {
        temp: Math.round(current.temperature_2m ?? 20),
        humidity: Math.round(current.relative_humidity_2m ?? 50),
        precipitation: Number((current.precipitation ?? 0).toFixed(1)),
        windSpeed: Math.round(current.wind_speed_10m ?? 10),
        windDirection: degToCompass(current.wind_direction_10m ?? 135),
        weatherCode: current.weather_code ?? 2,
        conditionLabel: wmoToSpanish(current.weather_code ?? 2),
      },
      hourly24: hourly24.length > 0 ? hourly24 : FALLBACK_WEATHER.hourly24,
      daily7: daily7.length > 0 ? daily7 : FALLBACK_WEATHER.daily7,
      isFallback: false,
    };
  } catch {
    return {
      ...FALLBACK_WEATHER,
      updatedAt: new Date().toISOString(),
    };
  }
}
