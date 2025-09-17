import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <h3>{movie.title}</h3>
      <p>{movie.tagline}</p>
      <p>Rating: {movie.vote_average}/10</p>
    </div>
  );
}

export default MovieCard;
