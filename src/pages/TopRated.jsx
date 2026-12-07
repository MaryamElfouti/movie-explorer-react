import React, { useEffect, useState } from "react";
import { getTopRatedMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

function TopRated() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getTopRatedMovies();
      setMovies(data);
    };

    fetchMovies();
  }, []);

  return (
    <div className="container">
      <h2>Top Rated Movies</h2>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default TopRated;