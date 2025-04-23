const Movie = require("../models/Movies")

const getMoviesServices = async () =>{
    const findMovies = await Movie.find();
    return findMovies;
}

module.exports = {
    getMoviesServices
}