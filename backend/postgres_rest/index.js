const express = require("express");
const cors = require("cors");

const moviesRouter = require("./routes/movies");
const ratingsRouter = require("./routes/ratings");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/movies", moviesRouter);
app.use("/ratings", ratingsRouter);

app.listen(PORT, () => {
    console.log(`REST API running at http://localhost:${PORT}`);
});
