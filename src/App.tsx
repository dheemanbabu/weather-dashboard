import React, { useState, useEffect } from 'react';
import './App.scss';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
}

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [city, setCity] = useState<string>('London');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const API_KEY = 'demo_key'; // In production, use environment variables
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('Weather data not found');
      }
      
      const data: WeatherData = await response.json();
      setWeather(data);
    } catch (err) {
      setError('Failed to fetch weather data. Using demo data.');
      // Demo data for portfolio demonstration
      setWeather({
        name: cityName,
        main: { temp: 22, feels_like: 25, humidity: 65 },
        weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
        wind: { speed: 3.5 }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  return (
    <div className="app">
      <div className="container">
        <h1 className="app__title">Weather Dashboard</h1>
        
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="search-form__input"
          />
          <button type="submit" className="search-form__button">
            Search
          </button>
        </form>

        {error && <div className="error">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading...</div>
        ) : weather ? (
          <div className="weather-card">
            <h2 className="weather-card__city">{weather.name}</h2>
            <div className="weather-card__main">
              <span className="weather-card__temp">{Math.round(weather.main.temp)}°C</span>
              <span className="weather-card__desc">{weather.weather[0].description}</span>
            </div>
            <div className="weather-card__details">
              <div>Feels like: {Math.round(weather.main.feels_like)}°C</div>
              <div>Humidity: {weather.main.humidity}%</div>
              <div>Wind: {weather.wind.speed} m/s</div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default App;