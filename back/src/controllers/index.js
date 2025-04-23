const {getMoviesServices} = require("../services/moviesServices")

const moviesController = async (req, res) => {
    try{

        const movies = await getMoviesServices();

        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({message:"Error al obtener las películas", error})
    }
};

module.exports = {
    moviesController,
}