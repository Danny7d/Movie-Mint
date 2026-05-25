import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaFilm, FaStar, FaCalendar, FaPlay } from "react-icons/fa";
import "./Genres.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const GENRES = [
  { id: 28, name: "Action", color: "#ef4444" },
  { id: 12, name: "Adventure", color: "#f97316" },
  { id: 16, name: "Animation", color: "#eab308" },
  { id: 35, name: "Comedy", color: "#84cc16" },
  { id: 80, name: "Crime", color: "#22c55e" },
  { id: 99, name: "Documentary", color: "#14b8a6" },
  { id: 18, name: "Drama", color: "#06b6d4" },
  { id: 10751, name: "Family", color: "#0ea5e9" },
  { id: 14, name: "Fantasy", color: "#3b82f6" },
  { id: 36, name: "History", color: "#6366f1" },
  { id: 27, name: "Horror", color: "#8b5cf6" },
  { id: 10402, name: "Music", color: "#a855f7" },
  { id: 9648, name: "Mystery", color: "#d946ef" },
  { id: 10749, name: "Romance", color: "#ec4899" },
  { id: 878, name: "Science Fiction", color: "#f43f5e" },
  { id: 10770, name: "TV Movie", color: "#f97316" },
  { id: 53, name: "Thriller", color: "#f59e0b" },
  { id: 10752, name: "War", color: "#84cc16" },
  { id: 37, name: "Western", color: "#22c55e" },
];

function Genres() {
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (selectedGenre) {
      loadMoviesByGenre();
    }
  }, [selectedGenre, page, loadMoviesByGenre]);

  const loadMoviesByGenre = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${selectedGenre.id}&page=${page}&sort_by=popularity.desc`,
      );
      const data = await response.json();
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 0);
    } catch (error) {
      console.error("Error loading movies by genre:", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [selectedGenre, page]);

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    setPage(1);
  };

  const handleBackToGenres = () => {
    setSelectedGenre(null);
    setMovies([]);
    setPage(1);
  };

  const loadPage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  if (selectedGenre) {
    return (
      <div className="genres-container">
        <div className="genre-header">
          <button onClick={handleBackToGenres} className="back-btn">
            ← Back to Genres
          </button>
          <div className="genre-info">
            <h1 style={{ color: selectedGenre.color }}>
              {selectedGenre.name} Movies
            </h1>
            <p>Discover the best {selectedGenre.name.toLowerCase()} films</p>
          </div>
        </div>

        {loading ? (
          <div className="movies-loading">
            <div className="loading-spinner"></div>
            <p>Loading {selectedGenre.name} movies...</p>
          </div>
        ) : (
          <>
            <div className="movies-grid">
              {movies.map((movie) => (
                <Link
                  key={movie.id}
                  to={`/movie/${movie.id}`}
                  className="movie-card"
                >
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
                  </div>
                </Link>
              ))}
            </div>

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

  return (
    <div className="genres-container">
      <div className="genres-header">
        <h1>Browse by Genre</h1>
        <p>Explore movies by your favorite categories</p>
      </div>

      <div className="genres-grid">
        {GENRES.map((genre) => (
          <button
            key={genre.id}
            onClick={() => handleGenreSelect(genre)}
            className="genre-card"
            style={{
              background: `linear-gradient(135deg, ${genre.color}22, ${genre.color}44)`,
            }}
          >
            <div className="genre-icon" style={{ color: genre.color }}>
              <FaFilm />
            </div>
            <h3 style={{ color: genre.color }}>{genre.name}</h3>
            <div
              className="genre-hover"
              style={{ backgroundColor: genre.color }}
            ></div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Genres;
