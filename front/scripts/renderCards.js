const container = document.getElementById("movies-container");

const renderCards = (data) => {

    if (!container) {
        console.error("El elemento con ID 'movies-container' no se encontró en el DOM.");
        return;
    }
    
    const movieCards = data.map(movie => `
        <div class = "movie-card">
            <img src = "${movie.poster}" alt = "${movie.title}">
            <div class = "info">
                <h3>${movie.title} (${movie.year})</h3>
                <p><strong>Director:</strong> ${movie.director}</p>
                <p><strong>Duración:</strong> ${movie.duration}</p>
                <p><strong>Género:</strong> ${movie.genre.join(", ")}</p>
                <p><strong>Rating:</strong> ⭐${movie.rate}</p>
            </div>
        </div>
    `).join("");
    
    container.innerHTML = movieCards;
}

module.exports = renderCards; 