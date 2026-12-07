function HourlyForecast({ forecastData }) {
  const hourly = forecastData.slice(0, 8);
  const temperatures = hourly.map((item) => item.main.temp);
  const minimum = Math.min(...temperatures);
  const maximum = Math.max(...temperatures);
  const range = maximum - minimum || 1;

  const points = temperatures.map((temperature, index) => {
    const x = 30 + (index * 120);
    const y = 86 - (((temperature - minimum) / range) * 48);
    return { x, y };
  });

  const line = points.map((point) => `${point.x},${point.y}`).join(' ');
  const area = points.length
    ? `30,110 ${line} ${points[points.length - 1].x},110`
    : '';

  return (
    <section className="hourly-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Today</span>
          <h2>Hourly forecast</h2>
        </div>
        <span className="forecast-unit">Temperature °C</span>
      </div>

      <div className="hourly-scroll">
        {hourly.map((item) => {
          const date = new Date(item.dt * 1000);
          const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          const rain = Math.round((item.pop || 0) * 100);
          return (
            <article className="hourly-card" key={item.dt}>
              <time>{time}</time>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt={item.weather[0].description}
              />
              <strong>{Math.round(item.main.temp)}°</strong>
              <span className="rain-chance"><i>◒</i> {rain}%</span>
            </article>
          );
        })}
      </div>

      {hourly.length > 1 && (
        <div className="temperature-chart" aria-label="Hourly temperature chart">
          <svg viewBox="0 0 870 120" role="img" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#91bff2" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#c8d8ef" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <polygon points={area} fill="url(#chartFill)" />
            <polyline points={line} fill="none" stroke="#719ed6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((point, index) => (
              <circle key={hourly[index].dt} cx={point.x} cy={point.y} r="4" fill="#fff" stroke="#719ed6" strokeWidth="2" />
            ))}
          </svg>
        </div>
      )}
    </section>
  );
}

export default HourlyForecast;
