function Loading() {
  return (
    <div className="loading-state" role="status" aria-live="polite" aria-label="Loading weather">
      <div className="loading-grid">
        <div className="skeleton skeleton-current" />
        <div className="skeleton-column">
          <div className="skeleton skeleton-hourly" />
          <div className="skeleton skeleton-details" />
        </div>
      </div>
    </div>
  );
}

export default Loading;
