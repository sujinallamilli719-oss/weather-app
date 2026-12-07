function DailyForecast({ forecastData }) {
  const grouped = forecastData.reduce((days, item) => {
    const key = new Date(item.dt * 1000).toLocaleDateString([], {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    if (!days[key]) days[key] = [];
    days[key].push(item);
    return days;
  }, {});

  const daily = Object.entries(grouped).slice(0, 5).map(([, items]) => {
    const midday = items.find((item) => {
      const hour = new Date(item.dt * 1000).getHours();
      return hour >= 11 && hour <= 14;
    }) || items[Math.floor(items.length / 2)];
    return {
      date: new Date(midday.dt * 1000),
      item: midday,
      minimum: Math.round(Math.min(...items.map((entry) => entry.main.temp_min))),
      maximum: Math.round(Math.max(...items.map((entry) => entry.main.temp_max))),
      rain: Math.round(Math.max(...items.map((entry) => entry.pop || 0)) * 100),
    };
  });

  return (
    <section className="daily-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">This week</span>
          <h2>5-day forecast</h2>
        </div>
      </div>
      <div className="daily-list">
        {daily.map((day) => (
          <article className="daily-card" key={day.date.toISOString()}>
            <div className="daily-date">
              <strong>{day.date.toLocaleDateString([], { weekday: 'short' })}</strong>
              <span>{day.date.toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
            </div>
            <img
              src={`https://openweathermap.org/img/wn/${day.item.weather[0].icon}@2x.png`}
              alt={day.item.weather[0].description}
            />
            <div className="daily-condition">
              <span>{day.item.weather[0].main}</span>
              <small><i>◒</i> {day.rain}% rain</small>
            </div>
            <div className="daily-temperatures">
              <strong>{day.maximum}°</strong>
              <span>{day.minimum}°</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DailyForecast;
