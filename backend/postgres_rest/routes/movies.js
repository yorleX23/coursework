const express = require("express");
const router = express.Router();
const pool = require("../db");

function formatMovie(movie) {
  if (movie.release_date instanceof Date) {
    movie.release_date = movie.release_date.toISOString().split("T")[0];
  }
  return movie;
}


router.get("/", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;

    const result = await pool.query(
      "SELECT id, title, overview, release_date, vote_average FROM movies LIMIT $1",
      [limit]
    );

    res.json(result.rows.map(formatMovie));
  } catch (err) {
    console.error("error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


router.get("/search/title", async (req, res) => {
  try {
    const title = `%${req.query.title || ""}%`;

    const result = await pool.query(
      "SELECT id, title, overview, release_date, vote_average FROM movies WHERE LOWER(title) LIKE LOWER($1) LIMIT 20",
      [title]
    );

    res.json(result.rows.map(formatMovie));
  } catch (err) {
    console.error("error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


router.get("/top/list", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const result = await pool.query(
      "SELECT id, title, overview, release_date, vote_average FROM movies ORDER BY vote_average DESC LIMIT $1",
      [limit]
    );

    res.json(result.rows.map(formatMovie));
  } catch (err) {
    console.error("error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/titles", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 1000;

    const result = await pool.query(
      "SELECT title FROM movies LIMIT $1",
      [limit]
    );

    const titles = result.rows.map(row => row.title);

    res.json(titles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, overview, release_date, vote_average FROM movies WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(formatMovie(result.rows[0]));
  } catch (err) {
    console.error("error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
