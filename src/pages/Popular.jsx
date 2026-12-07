import React, { useEffect, useState } from "react";
import { getPopularMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

function Popular() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getPopularMovies();
      setMovies(data);
    };

    fetchMovies();
  }, []);

  return (
    <div className="container">
      <h2>Popular Movies</h2>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Popular;