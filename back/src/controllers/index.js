const {getMoviesServices} = require("../services/moviesServices")

const moviesController = (req, res) => {

    const movies = getMoviesServices();

    res.status(200).send(movies);
};

module.exports = {
    moviesController,
}