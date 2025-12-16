const db = require("./db.js");

module.exports = {
  
  Movie: {
    ratings: async (parent) => {
      const result = await db.query(
        "SELECT * FROM ratings WHERE movie_id = $1",
        [parent.id]
      );
      return result.rows;
    },
  },

  Query: {
    movies: async (_, { limit = 50 }) => {
      const result = await db.query(
        "SELECT * FROM movies LIMIT $1",
        [limit]
      );
      return result.rows;
    },

     moviesTitles: async (_, { limit = 1000 }) => {
    const result = await db.query(
      "SELECT title FROM movies LIMIT $1",
      [limit]
    );

    return result.rows.map(r => r.title);
  },

movie: async (_, { id }) => {
  const result = await db.query(
    "SELECT * FROM movies WHERE id = $1",
    [id]
  );

  const movie = result.rows[0];
  if (!movie) return null;


  if (movie.release_date && !isNaN(Number(movie.release_date))) {
    movie.release_date = new Date(Number(movie.release_date))
      .toISOString()
      .split("T")[0];
  }

  return movie;
},

 

    ratings: async (_, { limit = 50 }) => {
      const result = await db.query(
        "SELECT * FROM ratings LIMIT $1",
        [limit]
      );
      return result.rows;
    },

    ratingsByMovie: async (_, { movie_id }) => {
      const result = await db.query(
        "SELECT * FROM ratings WHERE movie_id = $1",
        [movie_id]
      );
      return result.rows;
    },

    ratingsByUser: async (_, { user_id }) => {
      const result = await db.query(
        "SELECT * FROM ratings WHERE user_id = $1",
        [user_id]
      );
      return result.rows;
    },

    topMovies: async (_, { limit = 10 }) => {
      const result = await db.query(`
        SELECT movie_id,
               AVG(rating) AS avg_rating,
               COUNT(*) AS count
        FROM ratings
        GROUP BY movie_id
        HAVING COUNT(*) > 10
        ORDER BY avg_rating DESC
        LIMIT $1
      `, [limit]);

      return result.rows.map(r => ({
        movie_id: r.movie_id,
        avg_rating: Number(r.avg_rating),
        count: Number(r.count),
      }));
    },

    movieWithRatings: async (_, { id }) => {
      const movie = await db.query(
        "SELECT * FROM movies WHERE id = $1",
        [id]
      );
      return movie.rows[0];
    },
  },
Mutation:{
  addRating: async (_, { movie_id, rating }) => {
    const user_id = 1;
    
    const result = await db.query(
      `INSERT INTO ratings (user_id, movie_id, rating, timestamp)
         VALUES ($1, $2, $3, EXTRACT(EPOCH FROM NOW())::BIGINT)
         RETURNING user_id, movie_id, rating, timestamp`,
      [user_id, movie_id, rating]
    );
    const row = result.rows[0];
row.rating = Number(row.rating);


if (row.timestamp) {
  row.timestamp = new Date(Number(row.timestamp) * 1000)
    .toISOString()
    .replace("T", " ")
    .split(".")[0];
}

return row;
  }
}

};
