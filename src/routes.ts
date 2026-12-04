import {Router} from "express";
import * as MovieController from "./controllers/movies-controller";

const router = Router();

router.get("/movies", MovieController.getMovies);
router.get("/movies/:id", MovieController.getMovieById);

router.post("/movies", MovieController.postMovie);

export default router; 