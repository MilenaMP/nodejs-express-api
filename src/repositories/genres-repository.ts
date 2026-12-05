import {GenreModel} from "../models/genre-model";
import fs from "fs/promises";

export const findAllGenres = async (): Promise<GenreModel[]> => {
    const data = await fs.readFile("./src/data/genres.json", "utf-8");
    const genres: GenreModel[] = JSON.parse(data);

    return genres;
};


