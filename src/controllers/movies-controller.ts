import {Request, Response} from "express"; 
import * as service from "../services/movies-service";

export const getMovies = async (req: Request, res: Response) => {
    const httpResponse = await service.getMoviesService();
    
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getMovieById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await service.getMovieByIdService(id); 

    res.status(httpResponse.statusCode).json(httpResponse.body);
}