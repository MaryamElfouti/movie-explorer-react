import axios from "axios";

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

const API = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
});


export const getPopularMovies = async () => {
  const response = await API.get("/movie/popular");
  return response.data.results;
};

export const getTopRatedMovies = async () => {
  const response = await API.get("/movie/top_rated");
  return response.data.results;
};


export const searchMovies = async (query) => {
  const response = await API.get("/search/movie", {
    params: { query },
  });
  return response.data.results;
};

export const getMovieDetails = async (id) => {
  const response = await API.get(`/movie/${id}`);
  return response.data;
};


export const getMovieVideos = async (id) => {
  const response = await API.get(`/movie/${id}/videos`);
  return response.data.results;
};