import { useEffect, useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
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
      setForecastData(forecastResponse.data.list);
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
      setForecastData(forecastResponse.data.list);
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
    clear: 'theme-sunny',
    rainy: 'theme-rainy',
    drizzle: 'theme-rainy',
    cloudy: 'theme-cloudy',
    haze: 'theme-cloudy',
    mist: 'theme-cloudy',
    fog: 'theme-cloudy',
    snow: 'theme-snow',
    thunderstorm: 'theme-thunderstorm',
  }[condition] || 'theme-default';

  return (
    <div className={`app-shell ${themeClass}`}>
      <div className="app-overlay" />
      <main className="weather-app">
        <header className="app-header">
          <a className="brand" href="/" aria-label="Meteora home">
            <span className="brand-mark" aria-hidden="true">M</span>
            <span>Meteora</span>
          </a>
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            onUseLocation={handleUseLocation}
          />
        </header>

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weatherData ? (
          <div className="dashboard-grid">
            <WeatherCard weatherData={weatherData} now={now} />
            <div className="dashboard-content">
              <HourlyForecast forecastData={forecastData} />
              <WeatherDetails weatherData={weatherData} />
            </div>
            <DailyForecast forecastData={forecastData} />
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default App;
