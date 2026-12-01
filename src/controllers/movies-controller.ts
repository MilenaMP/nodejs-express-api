import {Request, Response} from "express"; 
import { getMoviesService } from "../services/movies-service";

export const getMovies = async (req: Request, res: Response) => {
    const httpResponse = await getMoviesService();
    
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

