import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getMovieDetails,
  getMovieVideos,
} from "../services/movieService";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getMovieDetails(id);
      const videoData = await getMovieVideos(id);

      setMovie(data);
      setVideos(videoData);
    };

    fetchDetails();
  }, [id]);

  if (!movie) {
    return <p>Loading...</p>;
  }

  const trailer =
  videos.find(
    (video) =>
      video.type === "Trailer" &&
      video.site === "YouTube" &&
      video.official === true
  ) ||
  videos.find(
    (video) =>
      video.type === "Trailer" &&
      video.site === "YouTube"
  );

  return (
    <div className="movie-details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <h2>{movie.title}</h2>

      <p>{movie.overview}</p>

      <p>Release Date: {movie.release_date}</p>

      <p>Rating: {movie.vote_average}</p>

      {trailer && (
        <a
          href={`https://www.youtube.com/watch?v=${trailer.key}`}
          target="_blank"
          rel="noreferrer"
        >
          Watch Trailer
        </a>
      )}
    </div>
  );
}

export default MovieDetails;