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
      <div className="weather-card-glow" />
      <div className="weather-card__main">
        <div className="weather-card__info">
          <p className="live-badge"><span /> Live weather</p>
          <h2 className="city-name">{weatherData.name}, {weatherData.sys.country}</h2>
          <p className="date-time">{formattedDate} · {formattedTime}</p>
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
          <p className="feels-like">Feels like <strong>{feelsLike}°C</strong></p>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
