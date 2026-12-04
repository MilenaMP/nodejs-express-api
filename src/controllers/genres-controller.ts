import { Request, Response } from "express";
import * as service from "../services/genres-service";

export const getGenres = async (req:Request, res:Response) => {
    const response = await service.getGenresService();
    res.status(response.statusCode).json(response.body);
};