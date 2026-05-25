import { useState, useEffect } from "react";
import { UserAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { useWatchlist } from "../context/WatchlistContext";
import { useReviews } from "../context/ReviewsContext";
import { useUserProfile } from "../context/UserProfileContext";
import { FaHeart, FaBookmark, FaFilm, FaStar, FaEdit, FaCalendar, FaEnvelope, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const { session } = UserAuth();
  const { favorites } = useFavorites();
  const { watchlist, watchedCount } = useWatchlist();
  const { getUserReviewForMovie } = useReviews();
  const { getProfileByUserId } = useUserProfile();
  
  const [profile, setProfile] = useState(null);
  const [userReviews, setUserReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (session?.user) {
      loadProfileData();
    }
  }, [session]);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      // Load user profile
      const profileResult = await getProfileByUserId(session.user.id);
      if (profileResult.success) {
        setProfile(profileResult.data);
      }

      // Load user reviews
      const reviews = [];
      for (const favorite of favorites) {
        const reviewResult = await getUserReviewForMovie(favorite.id, session.user.id);
        if (reviewResult.success && reviewResult.data) {
          reviews.push({ ...reviewResult.data, movie: favorite });
        }
      }
      setUserReviews(reviews);
    } catch (error) {
      console.error("Error loading profile data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = () => {
    setEditData({
      username: profile?.username || session.user.user_metadata?.username || "",
      bio: profile?.bio || "",
      favoriteGenres: profile?.favorite_genres || [],
    });
    setIsEditing(true);
  };

  const saveProfile = async () => {
    // Save profile logic here
    setIsEditing(false);
    loadProfileData();
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="profile-unauth">
        <h2>Please login to view your profile</h2>
        <Link to="/Login" className="login-btn">
          Login
        </Link>
      </div>
    );
  }

  const user = session.user;
  const daysActive = Math.ceil((Date.now() - new Date(user.created_at)) / (1000 * 60 * 60 * 24));

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-cover">
          <div className="profile-avatar">
            <FaUser />
          </div>
        </div>
        
        <div className="profile-info">
          <h1 className="profile-name">
            {profile?.username || user.user_metadata?.username || "Movie Lover"}
          </h1>
          <p className="profile-email">{user.email}</p>
          <p className="profile-joined">Member since {new Date(user.created_at).toLocaleDateString()}</p>
          
          <button className="edit-profile-btn" onClick={handleEditProfile}>
            <FaEdit /> Edit Profile
          </button>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <FaHeart className="stat-icon" />
          <div className="stat-content">
            <h3>{favorites.length}</h3>
            <p>Favorites</p>
          </div>
        </div>

        <div className="stat-card">
          <FaBookmark className="stat-icon" />
          <div className="stat-content">
            <h3>{watchlist.length}</h3>
            <p>Watchlist</p>
          </div>
        </div>

        <div className="stat-card">
          <FaFilm className="stat-icon" />
          <div className="stat-content">
            <h3>{watchedCount}</h3>
            <p>Watched</p>
          </div>
        </div>

        <div className="stat-card">
          <FaStar className="stat-icon" />
          <div className="stat-content">
            <h3>{userReviews.length}</h3>
            <p>Reviews</p>
          </div>
        </div>

        <div className="stat-card">
          <FaCalendar className="stat-icon" />
          <div className="stat-content">
            <h3>{daysActive}</h3>
            <p>Days Active</p>
          </div>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Recent Reviews</h2>
          {userReviews.length === 0 ? (
            <div className="empty-state">
              <FaStar />
              <p>No reviews yet. Start reviewing your favorite movies!</p>
              <Link to="/genres" className="browse-btn">
                Browse Movies
              </Link>
            </div>
          ) : (
            <div className="reviews-grid">
              {userReviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <div className="movie-info">
                      <h4>{review.movie.title}</h4>
                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < review.rating ? "filled" : ""} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="review-text">{review.review_text}</p>
                  <span className="review-date">
                    {new Date(review.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Favorite Movies</h2>
          {favorites.length === 0 ? (
            <div className="empty-state">
              <FaHeart />
              <p>No favorites yet. Start adding movies to your favorites!</p>
              <Link to="/genres" className="browse-btn">
                Browse Movies
              </Link>
            </div>
          ) : (
            <div className="favorites-grid">
              {favorites.slice(0, 6).map((movie) => (
                <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                        : "/placeholder.jpg"
                    }
                    alt={movie.title}
                  />
                  <div className="movie-info">
                    <h4>{movie.title}</h4>
                    <p>{new Date(movie.release_date).getFullYear()}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="edit-modal">
          <div className="modal-content">
            <h3>Edit Profile</h3>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={editData.username}
                onChange={(e) => setEditData({ ...editData, username: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea
                value={editData.bio}
                onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                placeholder="Tell us about yourself..."
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => setIsEditing(false)} className="cancel-btn">
                Cancel
              </button>
              <button onClick={saveProfile} className="save-btn">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
