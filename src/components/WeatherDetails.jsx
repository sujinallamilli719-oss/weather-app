function WeatherDetails({ weatherData }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const details = [
    { label: 'Humidity', value: `${weatherData.main.humidity}%`, icon: '💧' },
    { label: 'Wind Speed', value: `${weatherData.wind.speed} m/s`, icon: '🌬️' },
    { label: 'Pressure', value: `${weatherData.main.pressure} hPa`, icon: '🧭' },
    { label: 'Feels Like', value: `${Math.round(weatherData.main.feels_like)}°C`, icon: '🌡️' },
    { label: 'Sunrise', value: formatTime(weatherData.sys.sunrise), icon: '☀️' },
    { label: 'Sunset', value: formatTime(weatherData.sys.sunset), icon: '🌙' },
  ];

  return (
    <section className="weather-details">
      <div className="details-heading">
        <h3>Today’s Highlights</h3>
        <p>Key conditions for the day</p>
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
