const axios = require ("axios");
const renderForm = () => {

    const container = document.getElementById("formContainer");

    container.innerHTML = `
        <form id="movieForm">
            <input type="text" placeholder="Título" name="title" />
            <input type="text" placeholder="Año" name="year" />
            <input type="text" placeholder="Director" name="director" />
            <input type="text" placeholder="Duración" name="duration" />

            <label>Género</label>
            <div class="genres">
                <label><input type="checkbox" name="genre" value="Acción" /> Acción</label>
                <label><input type="checkbox" name="genre" value="Adventura" /> Adventura</label>
                <label><input type="checkbox" name="genre" value="Ciencia ficción" /> Ciencia ficción</label>
                <label><input type="checkbox" name="genre" value="Drama" /> Drama</label>
                <label><input type="checkbox" name="genre" value="Fantasía" /> Fantasía</label>
                <label><input type="checkbox" name="genre" value="Terror" /> Terror</label>
                <label><input type="checkbox" name="genre" value="Misterio" /> Misterio</label>
                <label><input type="checkbox" name="genre" value="Suspenso" /> Suspenso</label>
                <label><input type="checkbox" name="genre" value="Animación" /> Animación</label>
                <label><input type="checkbox" name="genre" value="Crimen" /> Crimen</label>
                <label><input type="checkbox" name="genre" value="Familia" /> Familia</label>
                <label><input type="checkbox" name="genre" value="Romance" /> Romance</label>
            </div>

            <input type="text" placeholder="Rating" name="rating" />
            <input type="text" placeholder="Poster" name="poster" />
            <div class="buttons">
                <button type="submit">Crear</button>
                <button type="button" id="clearButton">Limpiar</button>
            </div>
        </form>
        `
    const form = document.getElementById("movieForm");
    if (form){
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const textInputs = form.querySelectorAll("input[type='text']");
            let isValid = true;
            let errorMessage ="";

            textInputs.forEach((input) => {
                if (!input.value.trim()){
                    isValid = false;
                    errorMessage += `${input.placeholder} es obligatorio. `;
                }
            });

            const checkboxes = form.querySelectorAll("input[type='checkbox']:checked");
            if (checkboxes.length === 0) {
                isValid = false;
                errorMessage += "Debes seleccionar al menos un género. "
            }

            if (!isValid ) {
                alert(errorMessage);
            } else {
                const title = form.elements["title"].value.trim();
                const year = parseInt(form.elements["year"].value.trim());
                const director = form.elements["director"].value.trim();
                const duration = form.elements["duration"].value.trim();
                const rate = parseFloat(form.elements["rating"].value.trim());
                const poster = form.elements["poster"].value.trim();

                const genre = [];
                const checkboxes = form.querySelectorAll("input[name='genre']:checked");
                checkboxes.forEach(checkbox => {
                genre.push(checkbox.value);
            });

                const newMovie = {
                    title,
                    year,
                    director,
                    duration,
                    genre,
                    rate,
                    poster
                };
                
            axios.post("http://localhost:3000/movies", newMovie)
                .then((response) => {
                    alert("Película creada con éxito!");
                    form.reset();
            })
            .catch((error) => {
                alert("Hubo un error al crear la película.");
                console.error(error);
            });
            }
        })
    }

    const clearButton = document.getElementById("clearButton");
    if (clearButton) {
        clearButton.addEventListener("click", () => {
            const form = document.getElementById("movieForm");
            if (form){
                form.reset();
            }
        });
    }
};

module.exports = renderForm;