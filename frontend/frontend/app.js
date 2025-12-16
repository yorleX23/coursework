// =============== DOM-Елементи ===============
const tabRest = document.getElementById("tabRest");
const tabGraph = document.getElementById("tabGraph");
const restSection = document.getElementById("restSection");
const graphSection = document.getElementById("graphSection");

const restOutput = document.getElementById("restOutput");
const graphOutput = document.getElementById("graphOutput");
const restStatus = document.getElementById("restStatus");
const graphStatus = document.getElementById("graphStatus");

const restLimitInput = document.getElementById("restLimit");
const restMovieIdInput = document.getElementById("restMovieId");

const graphMovieSelect = document.getElementById("graphMovieSelect");
const addMovieSelect = document.getElementById("addMovieSelect");
const addRatingValue = document.getElementById("addRatingValue");

const loader = document.getElementById("loader");


function showLoader() {
    loader.classList.remove("hidden");
}

function hideLoader() {
    loader.classList.add("hidden");
}

function setStatus(el, text, isError = false) {
    el.textContent = text || "";
    el.classList.toggle("error", isError);
}


tabRest.onclick = () => {
    restSection.classList.remove("hidden");
    graphSection.classList.add("hidden");
    tabRest.classList.add("active");
    tabGraph.classList.remove("active");
};

tabGraph.onclick = () => {
    restSection.classList.add("hidden");
    graphSection.classList.remove("hidden");
    tabGraph.classList.add("active");
    tabRest.classList.remove("active");
};

// REST API
const REST_URL = "http://localhost:3000";

document.getElementById("btnRestGetAll").onclick = async () => {
    const limitVal = restLimitInput.value ? Number(restLimitInput.value) : 50;
    const limit = isNaN(limitVal) ? 50 : limitVal;

    showLoader();
    setStatus(restStatus, "Виконується запит...");
    restOutput.textContent = "";

    try {
        const url = `${REST_URL}/movies?limit=${limit}`;
        const r = await fetch(url);

        if (!r.ok) {
            const text = await r.text();
            setStatus(restStatus, `Помилка HTTP ${r.status}`, true);
            restOutput.textContent = text;
            return;
        }

        const data = await r.json();
        setStatus(restStatus, `OK (${data.length} записів)`);
        restOutput.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        console.error(err);
        setStatus(restStatus, "Помилка з'єднання", true);
        restOutput.textContent = String(err);
    } finally {
        hideLoader();
    }
};

document.getElementById("btnRestGetById").onclick = async () => {
    const id = restMovieIdInput.value.trim();
    if (!id) {
        alert("Введіть ID фільму");
        return;
    }

    showLoader();
    setStatus(restStatus, "Виконується запит...");
    restOutput.textContent = "";

    try {
        const url = `${REST_URL}/movies/${id}`;
        const r = await fetch(url);

        if (!r.ok) {
            const text = await r.text();
            setStatus(restStatus, `Помилка HTTP ${r.status}`, true);
            restOutput.textContent = text;
            return;
        }

        const data = await r.json();
        setStatus(restStatus, "OK (1 запис або помилка)");
        restOutput.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        console.error(err);
        setStatus(restStatus, "Помилка з'єднання", true);
        restOutput.textContent = String(err);
    } finally {
        hideLoader();
    }
};

//  GraphQL 
const GRAPH_URL = "http://localhost:4000/graphql";

async function graphQL(query, variables = {}) {
    const r = await fetch(GRAPH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
    });
    return r.json();
}


async function loadMovieSelects() {
    showLoader();
    setStatus(graphStatus, "Завантаження списку фільмів...");

    try {
        const { data, errors } = await graphQL(`
          {
            movies(limit: 20000) {
              id
              title
            }
          }
        `);

        if (errors) {
            console.error(errors);
            setStatus(graphStatus, "GraphQL помилка при завантаженні фільмів", true);
            return;
        }

        const movies = data.movies || [];

        graphMovieSelect.innerHTML = "";
        addMovieSelect.innerHTML = "";

        movies.forEach((m) => {
            const opt1 = document.createElement("option");
            opt1.value = m.id;
            opt1.textContent = `${m.title} (id=${m.id})`;

            const opt2 = opt1.cloneNode(true);

            graphMovieSelect.appendChild(opt1);
            addMovieSelect.appendChild(opt2);
        });

        setStatus(graphStatus, `Фільми завантажено (${movies.length})`);
    } catch (err) {
        console.error(err);
        setStatus(graphStatus, "Помилка з'єднання з GraphQL", true);
    } finally {
        hideLoader();
    }
}

loadMovieSelects();
 
document.getElementById("btnGraphMovie").onclick = async () => {
    const id = Number(graphMovieSelect.value);
    if (!id) {
        alert("Немає вибраного фільму");
        return;
    }

    showLoader();
    setStatus(graphStatus, "Виконується GraphQL-запит...");
    graphOutput.textContent = "";

    const q = `
      query($id: Int!) {
        movie(id: $id) {
          id
          title
          overview
          release_date
        }
      }
    `;

    try {
        const result = await graphQL(q, { id });
        if (result.errors) {
            setStatus(graphStatus, "GraphQL помилка", true);
            graphOutput.textContent = JSON.stringify(result.errors, null, 2);
            return;
        }
        setStatus(graphStatus, "OK");
        graphOutput.textContent = JSON.stringify(result.data, null, 2);
    } catch (err) {
        console.error(err);
        setStatus(graphStatus, "Помилка з'єднання", true);
        graphOutput.textContent = String(err);
    } finally {
        hideLoader();
    }
};


document.getElementById("btnGraphMovieRatings").onclick = async () => {
    const id = Number(graphMovieSelect.value);
    if (!id) {
        alert("Немає вибраного фільму");
        return;
    }

    showLoader();
    setStatus(graphStatus, "Виконується GraphQL-запит (фільм + рейтинги)...");
    graphOutput.textContent = "";

    const q = `
      query($id: Int!) {
        movieWithRatings(id: $id) {
          id
          title
          ratings {
            user_id
            rating
          }
        }
      }
    `;

    try {
        const result = await graphQL(q, { id });
        if (result.errors) {
            setStatus(graphStatus, "GraphQL помилка", true);
            graphOutput.textContent = JSON.stringify(result.errors, null, 2);
            return;
        }
        setStatus(graphStatus, "OK");
        graphOutput.textContent = JSON.stringify(result.data, null, 2);
    } catch (err) {
        console.error(err);
        setStatus(graphStatus, "Помилка з'єднання", true);
        graphOutput.textContent = String(err);
    } finally {
        hideLoader();
    }
};


document.getElementById("btnAddRating").onclick = async () => {
    const movie_id = Number(addMovieSelect.value);
    const rating = Number(addRatingValue.value);

    if (!movie_id) {
        alert("Оберіть фільм");
        return;
    }
    if (isNaN(rating)) {
        alert("Введіть оцінку");
        return;
    }

    showLoader();
    setStatus(graphStatus, "Відправка mutation addRating...");
    graphOutput.textContent = "";

    const q = `
      mutation($movie_id: Int!, $rating: Float!) {
        addRating(movie_id: $movie_id, rating: $rating) {
          movie_id
          rating
          timestamp
        }
      }
    `;

    try {
        const result = await graphQL(q, { movie_id, rating });
        if (result.errors) {
            setStatus(graphStatus, "GraphQL помилка", true);
            graphOutput.textContent = JSON.stringify(result.errors, null, 2);
            return;
        }
        setStatus(graphStatus, "OK (рейтинг додано)");
        graphOutput.textContent = JSON.stringify(result.data, null, 2);
    } catch (err) {
        console.error(err);
        setStatus(graphStatus, "Помилка з'єднання", true);
        graphOutput.textContent = String(err);
    } finally {
        hideLoader();
    }
};
