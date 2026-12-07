import React from "react";
import { Link } from "react-router-dom";
import "../styles/MovieCard.css";

function MovieCard({ movie }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img
          src={imageUrl}
          alt={movie.title}
          className="movie-poster"
        />
      </Link>

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>
          Release: {movie.release_date || "Unknown"}
        </p>

        <p className="rating">
          ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;