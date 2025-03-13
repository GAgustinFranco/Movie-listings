console.log(tempData);

import {tempData} from "./tempData.js";

const container = document.getElementById("movies-container");

const movieCards = tempData.map(movie => `
    <div class = "movie-card">
        <img src = "${movie.poster}" alt = "${movie.title}">
        <div class = "info">
            <h3>${movie.title} (${movie.year})</h3>
            <p><strong>Director:</strong> ${movie.director}</p>
            <p><strong>Duración:</strong> ${movie.duration}</p>
            <p><strong>Género:</strong> ${movie.genre.map(g => `<span class = "genre"> ${g}</span>`).join(", ")}</p>
            <p><strong>Rating:</strong> ⭐${movie.rate}</p>
        </div>
    </div>
`).join("");

container.innerHTML = movieCards;