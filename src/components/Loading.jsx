function Loading() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="spinner" />
      <p>Fetching weather data...</p>
    </div>
  );
}

export default Loading;
