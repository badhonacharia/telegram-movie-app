const moviesContainer = document.getElementById("movies");
const languageSelect = document.getElementById("language");

function fetchMovies(language) {
  moviesContainer.innerHTML = "<p class='loading'>Loading movies...</p>";

  fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&with_original_language=${language}&sort_by=popularity.desc`)
    .then(res => res.json())
    .then(data => {
      moviesContainer.innerHTML = "";

      data.results.slice(0, 12).forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.className = "movie";

        movieCard.innerHTML = `
          <img src="${IMAGE_BASE + movie.poster_path}" alt="${movie.title}">
          <h3>${movie.title}</h3>
          <p>${movie.overview ? movie.overview.slice(0, 100) + "..." : "No description available."}</p>
          <div class="meta">
            ⭐ ${movie.vote_average}
          </div>
          <a class="btn" href="https://www.justwatch.com" target="_blank">
            Where to Watch
          </a>
        `;

        moviesContainer.appendChild(movieCard);
      });
    })
    .catch(() => {
      moviesContainer.innerHTML = "<p>Error loading movies.</p>";
    });
}

fetchMovies(languageSelect.value);

languageSelect.addEventListener("change", () => {
  fetchMovies(languageSelect.value);
});
