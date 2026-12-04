import {Request, Response} from "express"; 
import * as service from "../services/movies-service";
import { noContent } from "../utils/https-helper";
import { DetailsModel } from "../models/details-model";

export const getMovies = async (req: Request, res: Response) => {
    const httpResponse = await service.getMoviesService();
    
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getMovieById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await service.getMovieByIdService(id); 

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const postMovie = async (req: Request, res: Response) => {
    const bodyValue = req.body;
    const httpResponse = await service.createMovieService(bodyValue);

    if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
    } 
}    

export const deleteMovie = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await service.deleteMovieService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updateMovie = async (req: Request, res: Response) => { 
    const id = parseInt(req.params.id);
    const bodyValue : DetailsModel = req.body;
    const httpResponse = await service.updateMovieService(id, bodyValue);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}