import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>{movie.title}</h1>
      <p><em>{movie.tagline}</em></p>
      <p>⭐ {movie.vote_average}/10</p>
      <p><strong>Release date:</strong> {new Date(movie.release_date).toLocaleDateString()}</p>
      <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
      <p><strong>Overview:</strong> {movie.overview}</p>
      <Link to="/" style={{ color: "blue" }}>⬅ Back to list</Link>
    </div>
  );
}

export default MovieDetail;
