import {Request, Response} from "express"; 
import { getMoviesService } from "../services/movies-service";

export const getMovies = async (req: Request, res: Response) => {
    const data = await getMoviesService();
    res.status(200).json(data);
};

