const container = document.getElementById("formContainer");

const renderForm = () => {

    const container = document.getElementById("formContainer");
    if (!container) {
        console.error("El elemento con ID 'formContainer' no se encontró en el DOM.");
        return;
    }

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