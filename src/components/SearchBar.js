export default function SearchBar({ search, onSearch, genres, activeGenre, onGenreChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="input search-input"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        {search && (
          <button className="clear-btn" onClick={() => onSearch("")}>✕</button>
        )}
      </div>
      <div className="genre-filters">
        {genres.map((g) => (
          <button
            key={g}
            className={`genre-btn ${activeGenre === g ? "active" : ""}`}
            onClick={() => onGenreChange(g)}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}
