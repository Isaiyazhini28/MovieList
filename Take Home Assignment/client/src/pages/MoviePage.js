import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './MoviePage.css';

function MoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios.get(`/api/movies/${id}`).then(res => setMovie(res.data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const releaseDate = new Date(movie.release_date).toLocaleDateString();
  const runtime = movie.runtime ? `${movie.runtime} min` : 'N/A';

  return (
    <div className="movie-detail">
      <button onClick={() => navigate('/')}>Back to list</button>
      <h2>{movie.title}</h2>
      <p>{movie.tagline}</p>
      <p>Rating: {movie.vote_average}/10</p>
      <p>Release Date: {releaseDate}</p>
      <p>Runtime: {runtime}</p>
      <pre>{JSON.stringify(movie, null, 2)}</pre>
    </div>
  );
}

export default MoviePage;
