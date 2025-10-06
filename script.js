// Liste de films fictifs
const movies = [
  {
    title: "Inception",
    rating: 8.8,
    description: "Un voleur expérimenté plonge dans les rêves pour implanter des idées.",
    image: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg"
  },
  {
    title: "Interstellar",
    rating: 8.6,
    description: "Un groupe d'explorateurs voyage à travers un trou de ver pour sauver l'humanité.",
    image: "https://m.media-amazon.com/images/I/71yqY-8VSDL._AC_SY679_.jpg"
  },
  {
    title: "The Dark Knight",
    rating: 9.0,
    description: "Batman affronte le Joker dans une bataille pour Gotham.",
    image: "https://m.media-amazon.com/images/I/81AJdOIEIhL._AC_SY679_.jpg"
  },
  {
    title: "Avatar",
    rating: 7.8,
    description: "Un soldat humain découvre un nouveau monde sur Pandora.",
    image: "https://m.media-amazon.com/images/I/61OUGpUfAyL._AC_SY679_.jpg"
  },
  {
    title: "Titanic",
    rating: 7.9,
    description: "Une histoire d’amour inoubliable sur fond de tragédie maritime.",
    image: "https://m.media-amazon.com/images/I/71y5Z9n2txL._AC_SY679_.jpg"
  }
];

// Sélection du conteneur
const container = document.getElementById("movie-container");
const searchInput = document.getElementById("search");
const themeToggle = document.getElementById("theme-toggle");

// Fonction pour afficher les films
function displayMovies(list) {
  container.innerHTML = "";
  list.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}" class="movie-poster">
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-rating">⭐ ${movie.rating}</p>
        <p>${movie.description}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

// Recherche dynamique
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = movies.filter((movie) =>
    movie.title.toLowerCase().includes(term)
  );
  displayMovies(filtered);
});

// Thème clair / sombre
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Mode clair";
  } else {
    themeToggle.textContent = "🌙 Mode sombre";
  }
});

// Chargement initial
displayMovies(movies);
