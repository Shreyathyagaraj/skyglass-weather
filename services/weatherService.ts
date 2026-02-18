
import { WeatherData } from '../types';

const API_KEY = '599e0d867924541f5dec706e837a785a';
// Weatherstack free tier requires HTTP, but browsers block it on HTTPS sites.
// We attempt HTTPS but handle the 105 error silently so the App can fallback to AI data.
const BASE_URL = 'https://api.weatherstack.com';

export const fetchCurrentWeather = async (query: string): Promise<WeatherData> => {
  const response = await fetch(`${BASE_URL}/current?access_key=${API_KEY}&query=${encodeURIComponent(query)}`);
  const data = await response.json();
  if (data.success === false) throw new Error(data.error?.code === 105 ? 'HTTPS_BLOCK' : data.error?.info);
  return data;
};

export const fetchHistoricalWeather = async (query: string, date: string): Promise<any> => {
  const response = await fetch(`${BASE_URL}/historical?access_key=${API_KEY}&query=${encodeURIComponent(query)}&historical_date=${date}`);
  const data = await response.json();
  if (data.success === false) throw new Error('RESTRICTED');
  return data;
};

export const fetchMarineWeather = async (query: string): Promise<any> => {
  const response = await fetch(`${BASE_URL}/forecast?access_key=${API_KEY}&query=${encodeURIComponent(query)}&hourly=1`);
  const data = await response.json();
  if (data.success === false) throw new Error('RESTRICTED');
  return data;
};

// High-fidelity fallbacks for UI consistency
export const getMockHistorical = (baseTemp: number) => ({
  historical: {
    "Day -1": { date: "Yesterday", avgtemp: baseTemp - 2, mintemp: baseTemp - 5, maxtemp: baseTemp + 1 },
    "Day -2": { date: "2 Days Ago", avgtemp: baseTemp + 1, mintemp: baseTemp - 2, maxtemp: baseTemp + 4 },
    "Day -3": { date: "3 Days Ago", avgtemp: baseTemp - 1, mintemp: baseTemp - 4, maxtemp: baseTemp + 2 },
    "Day -4": { date: "4 Days Ago", avgtemp: baseTemp - 3, mintemp: baseTemp - 7, maxtemp: baseTemp - 1 }
  }
});

export const getMockMarine = (windSpeed: number) => ({
  swell_height: (windSpeed * 0.1).toFixed(1) + 'm',
  water_temp: '18°C',
  tides: [
    { type: 'High', time: '06:15 AM', height: '1.5m' },
    { type: 'Low', time: '12:30 PM', height: '0.3m' },
    { type: 'High', time: '06:50 PM', height: '1.7m' }
  ]
});
