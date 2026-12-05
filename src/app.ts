import express, { Request, Response } from "express";
import routes from "./routes";
import { getMovies } from "./controllers/movies-controller";
import cors from "cors"

function createApp() {
    const app = express();

    app.use(express.json());
    app.use("/api", routes);

    app.use(cors());

    return app;
}   

export default createApp;
