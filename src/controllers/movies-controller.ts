import {Request, Response} from "express"; 
import { getMoviesService } from "../services/movies-service";
import {OK} from "../utils/https-helper";

export const getMovies = async (req: Request, res: Response) => {
    const data = await getMoviesService();
    const response = await OK(data);
    res.status(response.statusCode).json(response.body);
};

