import {Router} from "express";
import * as MovieController from "./controllers/movies-controller";
import * as GenreController from "./controllers/genres-controller";

const router = Router();

router.get("/movies", MovieController.getMovies);
router.get("/movies/:id", MovieController.getMovieById);

router.post("/movies", MovieController.postMovie);

router.delete("/movies/:id", MovieController.deleteMovie);

router.patch("/movies/:id", MovieController.updateMovie);

router.get("/genres", GenreController.getGenres);

export default router; 