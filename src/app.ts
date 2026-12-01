import express, { Request, Response } from "express";
import routes from "./routes";
import { getMovies } from "./controllers/movies-controller";

function createApp() {
    const app = express();

    app.use(express.json());
    app.use("/api", routes);

    return app;
}   

export default createApp;
