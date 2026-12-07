function SearchBar({ query, setQuery, onSearch, onUseLocation }) {
  return (
    <form className="search-bar" onSubmit={onSearch}>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city or city, country"
        aria-label="Search city"
      />
      <div className="search-actions">
        <button type="submit" aria-label="Search city" title="Search city">
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="location-button" onClick={onUseLocation} aria-label="Use my location" title="Use my location">
          <span aria-hidden="true">⌖</span>
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
