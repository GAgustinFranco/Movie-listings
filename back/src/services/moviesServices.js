const Movie = require("../models/Movies")

const getMoviesServices = async () =>{
    const findMovies = await Movie.find();
    return findMovies;
}
const createMovie = async (movieData) => {
    const newMovie = await Movie.create(movieData);
    return newMovie;
}
const deleteMovieService = async (id) => {
    const deletedMovie = await Movie.findByIdAndDelete(id);
    return deletedMovie;
};

module.exports = {
    getMoviesServices,
    createMovie,
    deleteMovieService
}