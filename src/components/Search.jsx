import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaStar, FaCalendar, FaFilter, FaTimes, FaPlay } from "react-icons/fa";
import "./Search.css";

const API_KEY = "e3a0b3e438c6a4c5d8b7c6e4f3a2b1c0";

const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "popularity.asc", label: "Least Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "vote_average.asc", label: "Lowest Rated" },
  { value: "release_date.desc", label: "Newest First" },
  { value: "release_date.asc", label: "Oldest First" },
  { value: "title.asc", label: "Title (A-Z)" },
  { value: "title.desc", label: "Title (Z-A)" },
];

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  
  // Filter states
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [minRating, setMinRating] = useState("");

  useEffect(() => {
    if (query.trim()) {
      searchMovies();
    } else {
      setMovies([]);
      setTotalResults(0);
    }
  }, [query, page, selectedGenres, sortBy, yearFrom, yearTo, minRating]);

  const searchMovies = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      let url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&sort_by=${sortBy}`;
      
      // Add filters
      if (selectedGenres.length > 0) {
        url += `&with_genres=${selectedGenres.join(",")}`;
      }
      
      if (yearFrom) {
        url += `&primary_release_date.gte=${yearFrom}-01-01`;
      }
      
      if (yearTo) {
        url += `&primary_release_date.lte=${yearTo}-12-31`;
      }
      
      if (minRating) {
        url += `&vote_average.gte=${minRating}`;
      }

      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 0);
      setTotalResults(data.total_results || 0);
    } catch (error) {
      console.error("Error searching movies:", error);
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    searchMovies();
  };

  const handleGenreToggle = (genreId) => {
    setSelectedGenres(prev => 
      prev.includes(genreId) 
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSortBy("popularity.desc");
    setYearFrom("");
    setYearTo("");
    setMinRating("");
    setPage(1);
  };

  const loadPage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const activeFiltersCount = selectedGenres.length + 
    (yearFrom ? 1 : 0) + 
    (yearTo ? 1 : 0) + 
    (minRating ? 1 : 0) + 
    (sortBy !== "popularity.desc" ? 1 : 0);

  return (
    <div className="search-container">
      <div className="search-header">
        <h1>Advanced Search</h1>
        <p>Find your perfect movie with powerful filters</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for movies..."
            className="search-input"
          />
          <button type="button" onClick={() => setShowFilters(!showFilters)} className="filter-toggle">
            <FaFilter />
            Filters
            {activeFiltersCount > 0 && (
              <span className="filter-count">{activeFiltersCount}</span>
            )}
          </button>
        </div>

        {showFilters && (
          <div className="filters-panel">
            <div className="filter-section">
              <h3>Genres</h3>
              <div className="genre-filters">
                {GENRES.map((genre) => (
                  <button
                    key={genre.id}
                    type="button"
                    onClick={() => handleGenreToggle(genre.id)}
                    className={`genre-filter ${selectedGenres.includes(genre.id) ? "active" : ""}`}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-row">
              <div className="filter-section">
                <h3>Sort By</h3>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-section">
                <h3>Year Range</h3>
                <div className="year-inputs">
                  <input
                    type="number"
                    value={yearFrom}
                    onChange={(e) => setYearFrom(e.target.value)}
                    placeholder="From"
                    min="1900"
                    max={new Date().getFullYear()}
                    className="year-input"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    value={yearTo}
                    onChange={(e) => setYearTo(e.target.value)}
                    placeholder="To"
                    min="1900"
                    max={new Date().getFullYear()}
                    className="year-input"
                  />
                </div>
              </div>

              <div className="filter-section">
                <h3>Min Rating</h3>
                <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="filter-select">
                  <option value="">Any Rating</option>
                  <option value="9">9+ Stars</option>
                  <option value="8">8+ Stars</option>
                  <option value="7">7+ Stars</option>
                  <option value="6">6+ Stars</option>
                  <option value="5">5+ Stars</option>
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <button type="button" onClick={clearFilters} className="clear-filters">
                <FaTimes /> Clear All Filters
              </button>
            </div>
          </div>
        )}
      </form>

      {loading ? (
        <div className="search-loading">
          <div className="loading-spinner"></div>
          <p>Searching movies...</p>
        </div>
      ) : (
        <>
          {query.trim() && (
            <div className="search-results">
              <h2>
                {totalResults > 0 
                  ? `Found ${totalResults.toLocaleString()} results for "${query}"`
                  : `No results found for "${query}"`
                }
              </h2>
            </div>
          )}

          {movies.length > 0 && (
            <div className="movies-grid">
              {movies.map((movie) => (
                <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
                  <div className="movie-poster">
                    <img
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : "/placeholder.jpg"
                      }
                      alt={movie.title}
                    />
                    <div className="movie-overlay">
                      <FaPlay className="play-icon" />
                    </div>
                  </div>
                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <div className="movie-meta">
                      <div className="rating">
                        <FaStar className="star-icon" />
                        <span>{movie.vote_average?.toFixed(1) || "N/A"}</span>
                      </div>
                      <div className="year">
                        <FaCalendar className="calendar-icon" />
                        <span>
                          {movie.release_date
                            ? new Date(movie.release_date).getFullYear()
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                    {movie.genre_ids && movie.genre_ids.length > 0 && (
                      <div className="movie-genres">
                        {movie.genre_ids.slice(0, 3).map((genreId) => {
                          const genre = GENRES.find(g => g.id === genreId);
                          return genre ? (
                            <span key={genreId} className="genre-tag">
                              {genre.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => loadPage(page - 1)}
                disabled={page === 1}
                className="page-btn"
              >
                ← Previous
              </button>
              <span className="page-info">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => loadPage(page + 1)}
                disabled={page === totalPages}
                className="page-btn"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Search;
