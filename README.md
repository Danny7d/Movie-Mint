🎬 MovieMint

MovieMint is a modern movie discovery web app built with React + Vite that allows users to explore trending and popular movies, search for films, and view detailed information — all wrapped in a dynamic, cinematic UI.

This project was built as a frontend graduation project, with a strong focus on real-world API usage, component design, and user experience.

✨ Features

🔍 Movie Search

Search movies by title using the TMDB API

Real-time results with clean UI

Handles empty and no-result states gracefully

🎞️ Trending & Popular Sections

Displays trending and popular movies

Horizontal scroll for smooth browsing

Hover animations for better interaction

🌌 Dynamic Background

Background changes automatically at set intervals

Uses high-quality movie backdrops

Filters movies to ensure good visual quality

🎬 Movie Details Page

View detailed movie information when clicked

Includes overview, release date, rating, and cast

Trailer support with overlay modal

Trailer can be closed using ESC key

⚡ Responsive Design

Built with Tailwind CSS

Optimized for mobile and desktop screens

🛠️ Tech Stack

React (with Hooks)
Vite
React Router
Axios
Tailwind CSS
TMDB API
React Icons

🚀 Getting Started
1. Clone the repository
git clone https://github.com/Danny7d/Movie-Mint.git
cd Movie-Mint

2. Install dependencies
npm install

3. Environment variables

Create a .env file in the root directory and add:

VITE_TMDB_API_KEY=your_tmdb_api_key_here

You can get a free API key from https://www.themoviedb.org/settings/api after creating an account.

> Note: The free tier is sufficient for development and personal use. Be mindful of TMDB rate limits (roughly 40 requests per 10 seconds) when testing search or pagination features.

4. Run the app
npm run dev

🧠 Challenges & What I Learned

Understanding how to structure API requests and handle responses

Managing state across multiple components

Handling routing and dynamic URLs

Improving UI/UX without relying on backend logic

Filtering and selecting high-quality data from large API responses

This project helped me think more like a real frontend developer, not just someone writing components.

🔮 What’s Next

Skeleton loaders for better loading states

More advanced filtering (genres, ratings, years)

Improved accessibility (ARIA labels, keyboard navigation, focus management)

Performance optimizations (lazy loading images, code splitting)

Better error handling and fallback UI

👤 Author

Danny
Frontend Developer (React)
Built with curiosity, struggle, and growth
