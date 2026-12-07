function WeatherDetails({ weatherData }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const details = [
    { label: 'Humidity', value: `${weatherData.main.humidity}%`, icon: '💧', note: 'Comfort level', progress: weatherData.main.humidity },
    { label: 'Wind speed', value: `${weatherData.wind.speed} m/s`, icon: '↗', note: `${weatherData.wind.deg ? `${weatherData.wind.deg}° direction` : 'Surface wind'}`, progress: Math.min(weatherData.wind.speed * 8, 100) },
    { label: 'Pressure', value: `${weatherData.main.pressure} hPa`, icon: '◉', note: 'Sea level', progress: 64 },
    { label: 'Feels like', value: `${Math.round(weatherData.main.feels_like)}°C`, icon: '◎', note: 'Perceived temperature', progress: 72 },
    { label: 'Sunrise', value: formatTime(weatherData.sys.sunrise), icon: '☀', note: 'Morning', progress: 45 },
    { label: 'Sunset', value: formatTime(weatherData.sys.sunset), icon: '☾', note: 'Evening', progress: 75 },
    { label: 'Visibility', value: `${Math.round((weatherData.visibility || 0) / 100) / 10} km`, icon: '◌', note: 'Clear range', progress: Math.min(((weatherData.visibility || 0) / 10000) * 100, 100) },
  ];

  return (
    <section className="weather-details">
      <div className="details-heading">
        <h3>Today’s Highlights</h3>
        <p>Key conditions across the day</p>
      </div>
      <div className="details-grid">
        {details.map((item) => (
          <div key={item.label} className="detail-item">
            <span className="detail-icon">{item.icon}</span>
            <span className="detail-label">{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherDetails;
