const express = require("express");
const router = express.Router();
const db = require("../db");
console.log(" ratings.js LOADED from:", __filename);


router.get("/", async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;

        const result = await db.query(
            "SELECT user_id, movie_id, rating, timestamp FROM ratings LIMIT $1",
            [limit]
        );

        const rows = result.rows.map(r => ({
            ...r,
            rating: Number(r.rating),
        }));

        res.json(rows);
    } catch (err) {
        console.error(" GET /ratings error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});


router.get("/movie/:id", async (req, res) => {
    try {
        const movieId = req.params.id;

        const result = await db.query(
            "SELECT user_id, movie_id, rating, timestamp FROM ratings WHERE movie_id = $1",
            [movieId]
        );

        const rows = result.rows.map(r => ({
            ...r,
            rating: Number(r.rating),
        }));

        res.json(rows);

    } catch (err) {
        console.error(" GET /ratings/movie error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});


router.get("/user/:id", async (req, res) => {
    try {
        const userId = req.params.id;

        const result = await db.query(
            "SELECT user_id, movie_id, rating, timestamp FROM ratings WHERE user_id = $1",
            [userId]
        );

        const rows = result.rows.map(r => ({
            ...r,
            rating: Number(r.rating),
        }));

        res.json(rows);

    } catch (err) {
        console.error("GET /ratings/user error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});


router.get("/average/:movieId", async (req, res) => {
    try {
        const movieId = req.params.movieId;

        const result = await db.query(
            "SELECT AVG(rating) AS average_rating FROM ratings WHERE movie_id = $1",
            [movieId]
        );

        const avg = result.rows[0].average_rating;

        res.json({
            movieId,
            averageRating: avg ? Number(avg).toFixed(2) : null
        });

    } catch (err) {
        console.error(" GET /ratings/average error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});


router.get("/top", async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;

        const result = await db.query(`
            SELECT movie_id, AVG(rating) AS avg_rating, COUNT(*) AS cnt
            FROM ratings
            GROUP BY movie_id
            HAVING COUNT(*) > 10
            ORDER BY avg_rating DESC
            LIMIT $1
        `, [limit]);

        const rows = result.rows.map(r => ({
            movie_id: r.movie_id,
            avg_rating: Number(r.avg_rating).toFixed(2),
            count: Number(r.cnt),
        }));

        res.json(rows);

    } catch (err) {
        console.error(" GET /ratings/top error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});


router.post("/", async (req, res) => {
    try {
        const { user_id, movie_id, rating } = req.body;

        if (!user_id || !movie_id || !rating) {
            return res.status(400).json({ error: "Missing fields" });
        }

        const result = await db.query(
            `INSERT INTO ratings (user_id, movie_id, rating, timestamp)
             VALUES ($1, $2, $3, EXTRACT(EPOCH FROM NOW())::BIGINT)
             RETURNING user_id, movie_id, rating, timestamp`,
            [user_id, movie_id, rating]
        );

        const row = result.rows[0];
        row.rating = Number(row.rating);

        res.status(201).json(row);

    } catch (err) {
        console.error(" POST /ratings error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
