import { useEffect, useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

const DEFAULT_CITY = 'London';

function App() {
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [now, setNow] = useState(new Date());

  const fetchWeather = async (city) => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }

    const normalizedInput = city.trim();
    const [cityName, countryCode] = normalizedInput.split(',').map((part) => part.trim());
    const lookupValue = countryCode ? `${cityName},${countryCode}` : cityName;

    setLoading(true);
    setError('');

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      if (!apiKey || apiKey === 'your_openweather_api_key_here') {
        throw new Error('Please add your OpenWeatherMap API key to the .env file.');
      }

      const [currentResponse, forecastResponse] = await Promise.all([
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(lookupValue)}&appid=${apiKey}&units=metric`),
        axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(lookupValue)}&appid=${apiKey}&units=metric`),
      ]);

      setWeatherData(currentResponse.data);
      setForecastData(forecastResponse.data.list.slice(0, 5));
      setQuery(city);
    } catch (err) {
      setWeatherData(null);
      setError(err.response?.data?.message || err.message || 'Unable to fetch weather data.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (latitude, longitude) => {
    setLoading(true);
    setError('');

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      if (!apiKey || apiKey === 'your_openweather_api_key_here') {
        throw new Error('Please add your OpenWeatherMap API key to the .env file.');
      }

      const [currentResponse, forecastResponse] = await Promise.all([
        axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`),
        axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`),
      ]);

      setWeatherData(currentResponse.data);
      setForecastData(forecastResponse.data.list.slice(0, 5));
      setQuery(currentResponse.data.name);
    } catch (err) {
      setWeatherData(null);
      setError(err.response?.data?.message || err.message || 'Unable to fetch your location weather.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        () => {
          fetchWeather(DEFAULT_CITY);
        }
      );
    } else {
      fetchWeather(DEFAULT_CITY);
    }
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    fetchWeather(query);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
      },
      () => {
        setError('Location access was denied. Please search for a city manually.');
      }
    );
  };

  const condition = weatherData?.weather?.[0]?.main?.toLowerCase() || 'default';
  const themeClass = {
    sunny: 'theme-sunny',
    rainy: 'theme-rainy',
    cloudy: 'theme-cloudy',
    snow: 'theme-snow',
    thunderstorm: 'theme-thunderstorm',
  }[condition] || 'theme-default';

  return (
    <div className={`app-shell ${themeClass}`}>
      <div className="app-overlay" />
      <main className="weather-app">
        <section className="hero-section">
          <div>
            <p className="eyebrow">Live weather insights</p>
            <h1>Weatherly</h1>
            <p className="hero-text">A polished weather experience for today's forecast.</p>
          </div>
        </section>

        <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} onUseLocation={handleUseLocation} />

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weatherData ? (
          <>
            <WeatherCard weatherData={weatherData} now={now} />
            <WeatherDetails weatherData={weatherData} />
            <section className="forecast-section">
              <h2>Next 5 Forecasts</h2>
              <div className="forecast-list">
                {forecastData.map((item) => {
                  const date = new Date(item.dt * 1000);
                  const dayLabel = date.toLocaleDateString([], { weekday: 'short' });
                  const timeLabel = date.toLocaleTimeString([], { hour: 'numeric' });
                  return (
                    <div key={item.dt} className="forecast-item">
                      <span>{dayLabel}</span>
                      <span>{timeLabel}</span>
                      <strong>{Math.round(item.main.temp)}°C</strong>
                      <small>{item.weather[0].main}</small>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        ) : null}
      </main>
    </div>
  );
}

export default App;
