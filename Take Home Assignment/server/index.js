const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Load movies data
const moviesFilePath = path.join(__dirname, 'movies_metadata.json');
let movies = [];
try {
  const data = fs.readFileSync(moviesFilePath, 'utf-8');
  movies = JSON.parse(data);
} catch (err) {
  console.error('Error reading movies data:', err);
}

// GET all movies
app.get('/api/movies', (req, res) => {
  const simpleMovies = movies.map(m => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline || '',
    vote_average: m.vote_average
  }));
  res.json(simpleMovies);
});

// GET single movie by ID
app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => String(m.id) === req.params.id);
  if (!movie) return res.status(404).json({ message: 'Movie not found' });
  res.json(movie);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
