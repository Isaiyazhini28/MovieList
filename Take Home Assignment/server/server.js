const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;

app.use(cors());

const moviesPath = path.join(__dirname, "movies_metadata.json");
const movies = JSON.parse(fs.readFileSync(moviesPath, "utf-8"));

// ✅ List movies
app.get("/api/movies", (req, res) => {
  const list = movies.map(m => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average
  }));
  res.json(list);
});

// ✅ Get movie by ID
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find(m => String(m.id) === req.params.id);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  res.json(movie);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
