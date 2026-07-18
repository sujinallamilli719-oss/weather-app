function SearchBar({ query, setQuery, onSearch, onUseLocation }) {
  return (
    <form className="search-bar" onSubmit={onSearch}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city or city, country"
        aria-label="Search city"
      />
      <div className="search-actions">
        <button type="submit">Search</button>
        <button type="button" className="location-button" onClick={onUseLocation}>
          Use my location
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
