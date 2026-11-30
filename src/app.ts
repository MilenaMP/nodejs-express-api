import express, { Request, Response } from "express";
import { getMovies } from "./controllers/movies-controller";

function createApp() {
    const app = express();

    app.use(express.json());

    app.get("/", getMovies);

    return app;
}   

export default createApp;
