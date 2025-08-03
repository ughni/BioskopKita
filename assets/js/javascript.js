document.addEventListener("DOMContentLoaded", () => {
  // === ELEMEN DOM ===
  const btnMenu = document.querySelector(".menu-btn");
  const linkMenu = document.getElementById("linkMenu");
  const inputFilm = document.getElementById("movieSearchInput");
  const btnSearch = document.getElementById("btn-search");
  const containerCard = document.querySelector(".movie-grid");
  const notificationContainer = document.getElementById("notification-container");
  const modal = document.getElementById("movieDetailModal");
  const closeModalBtn = document.querySelector(".close-btn");

  btnMenu.addEventListener("click", () => {
    linkMenu.classList.toggle("aktifMenuBtn");
  });

  btnSearch.addEventListener("click", performSearch);

  inputFilm.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      performSearch();
    }
  });
  
  containerCard.addEventListener("click", async (e) => {
    if (e.target.classList.contains("card-btn")) {
      e.preventDefault(); // Mencegah link '#' bekerja
      const imdbID = e.target.dataset.imdbid;
      showLoading();
      try {
        const movieDetails = await getMovieDetails(imdbID);
        displayMovieDetails(movieDetails);
      } catch (error) {
        showError("Failed to fetch movie details.");
      } finally {
        clearNotifications();
      }
    }
  });
  
  closeModalBtn.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", (e) => {
    if (e.target == modal) {
      modal.style.display = "none";
    }
  });


  function performSearch() {
    const judulFilm = inputFilm.value.trim();
    if (judulFilm) {
      fetchAndDisplayMovies(judulFilm);
    } else {
      showError("Please enter a movie title to search.");
    }
  }

  async function fetchAndDisplayMovies(searchTerm) {
    showLoading();
    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=3b68268d&s=${searchTerm}`);
      const data = await response.json();
      
      clearNotifications();
      if (data.Response === "True") {
        displayMovies(data.Search);
      } else {
        showError(`Film tidak ditemukan: ${data.Error}`);
      }
    } catch (error) {
      showError(`An error occurred: ${error.message}`);
    }
  }

  async function getMovieDetails(imdbID) {
    const response = await fetch(`https://www.omdbapi.com/?apikey=3b68268d&i=${imdbID}&plot=full`);
    const data = await response.json();
    if (data.Response === "False") {
      throw new Error(data.Error);
    }
    return data;
  }

  function displayMovies(films) {
    containerCard.innerHTML = ""; 
    films.forEach(film => {
      const card = `
        <div class="movie-card" data-title="${film.Title}">
          <img src="${film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" alt="Poster for ${film.Title}">
          <div class="card-content">
            <h3>${film.Title}</h3>
            <p>${film.Type} | ${film.Year}</p>
            <a href="#" class="card-btn" data-imdbid="${film.imdbID}">Details</a>
          </div>
        </div>
      `;
      containerCard.insertAdjacentHTML("beforeend", card);
    });
  }

  function displayMovieDetails(detail) {
    const modalContent = modal.querySelector('.modal-content');
    modalContent.innerHTML = `
      <span class="close-btn">&times;</span>
      <div class="modal-body">
        <div class="modal-poster">
          <img src="${detail.Poster !== 'N/A' ? detail.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="Poster for ${detail.Title}">
        </div>
        <div class="modal-info">
          <h2>${detail.Title} <span>(${detail.Year})</span></h2>
          <div class="info-meta">
            <span>${detail.Rated}</span>
            <span>${detail.Runtime}</span>
            <span>${detail.Genre}</span>
          </div>
          <div class="info-ratings">
            <strong>IMDb Rating:</strong> ⭐ ${detail.imdbRating} / 10
          </div>
          <h3>Plot</h3>
          <p>${detail.Plot}</p>
          <h3>Actors</h3>
          <p>${detail.Actors}</p>
          <h3>Director</h3>
          <p>${detail.Director}</p>
        </div>
      </div>
    `;
    // Re-assign close button event listener karena innerHTML di-replace
    modalContent.querySelector('.close-btn').addEventListener('click', () => modal.style.display = 'none');
    modal.style.display = "block";
  }
  
  // Fungsi untuk menampilkan animasi loading
  function showLoading() {
    clearNotifications();
    containerCard.innerHTML = ''; 
    const loader = `<div class="loader"></div>`;
    notificationContainer.innerHTML = loader;
  }
  
  // Fungsi untuk menampilkan pesan error
  function showError(message) {
    clearNotifications();
    containerCard.innerHTML = ''; 
    const errorMsg = `<div class="error-message">${message}</div>`;
    notificationContainer.innerHTML = errorMsg;
  }
  
  // Fungsi untuk membersihkan notifikasi (loading/error)
  function clearNotifications() {
      notificationContainer.innerHTML = "";
  }
  
  // === INISIALISASI ===
  // Memuat daftar film awal saat halaman dibuka
  fetchAndDisplayMovies("avengers");
});