const {getMoviesServices, createMovie, deleteMovieService} = require("../services/moviesServices")

const moviesController = async (req, res) => {
    try{
        const movies = await getMoviesServices();
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({message:"Error al obtener las películas", error})
    }
};

const createMovieController = async (req, res) => {
    try{
        const {title, year, director, duration, genre, rate, poster} = req.body;

        if (!title || !year || !director || !duration || !genre || !rate || !poster) {
            return res.status(400).json({ message: "Faltan datos obligatorios" });
        }

        if (typeof year !== "number" || year.toString().length !== 4) {
            return res.status(400).json({ message: "El año debe ser un número de 4 dígitos" });
        }
        
        const newMovie = await createMovie({title, year, director, duration, genre, rate, poster});
        res.status(201).json({message: "Película creada exitosamente", movie: newMovie});
    }
    catch (error){
        res.status(500).json({message: "Error al crear la película", error});
    }
}

const deleteMovieController = async (req, res) => {
    try {
        const {id} = req.params;

        const deletedMovie = await deleteMovieService(id);

        if(!deletedMovie) {
            return res.status(404).json({message: "Película no encontrada"});
        }
        res.status(200).json({message: "Película eliminada correctamente", deletedMovie})
    } catch (error) {
        res.status(500).json({message: "Error al eliminar la película", error});
    }
}

module.exports = {
    moviesController,
    createMovieController,
    deleteMovieController
}

//