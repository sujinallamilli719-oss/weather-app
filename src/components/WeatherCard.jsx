function WeatherCard({ weatherData, now }) {
  const temp = Math.round(weatherData.main.temp);
  const feelsLike = Math.round(weatherData.main.feels_like);
  const description = weatherData.weather[0].description;
  const main = weatherData.weather[0].main;
  const iconCode = weatherData.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const formattedDate = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <section className="weather-card">
      <div className="weather-card__main">
        <div className="weather-card__info">
          <p className="live-badge">Live • {formattedTime}</p>
          <h2 className="city-name">{weatherData.name}, {weatherData.sys.country}</h2>
          <p className="date-time">{formattedDate}</p>
          <div className="temperature-block">
            <span className="temperature">{temp}°C</span>
            <div>
              <p className="condition">{main}</p>
              <p className="description">{description}</p>
            </div>
          </div>
        </div>
        <div className="weather-icon-wrap">
          <img src={iconUrl} alt={main} className="weather-icon" />
          <p className="feels-like">Feels like {feelsLike}°C</p>
        </div>
      </div>
      <div className="summary-row">
        <span>Humidity {weatherData.main.humidity}%</span>
        <span>Wind {weatherData.wind.speed} m/s</span>
        <span>Pressure {weatherData.main.pressure} hPa</span>
      </div>
      <div className="hourly-trend">
        <span className="trend-label">24h temperature trend</span>
        <div className="trend-bars">
          {[18, 21, 19, 22, 20].map((value, index) => (
            <div key={index} className="trend-bar-wrap">
              <div className="trend-bar" style={{ height: `${value}%` }} />
              <small>{['Now', '1h', '3h', '6h', '12h'][index]}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
