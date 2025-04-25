const {Router} = require("express");
const {moviesController, createMovieController,deleteMovieController} = require("../controllers");

const router = Router();

router.get("/movies", moviesController);
router.post("/movies", createMovieController);
router.delete("/movies/:id", deleteMovieController);

module.exports = router;