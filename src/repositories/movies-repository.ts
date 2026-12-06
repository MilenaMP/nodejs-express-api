import { DetailsModel } from "../models/details-model";
import { MovieModel } from "../models/movie-model";
import fs from "fs/promises";

const databasePath = "./src/data/movies.json";

const loadDatabase = async () => {
    const data = await fs.readFile(databasePath, "utf8");
    return JSON.parse(data);
};

const saveDatabase = async (data: MovieModel[]) => {
    await fs.writeFile(databasePath, JSON.stringify(data));
};

export const findAllMovies = async (): Promise<MovieModel[]> => {
    return await loadDatabase();
};

export const findMovieById = async (id:number):Promise<MovieModel | undefined> =>{
    const database = await loadDatabase();
    return database.find((movie) => movie.id === id); 
};

export const insertMovie = async (movie: MovieModel) => {
    const database = await loadDatabase();
    database.push(movie);
    await saveDatabase(database);
};

export const deleteOneMovie = async (id:number) => {
    const database = await loadDatabase();
    const index = database.findIndex((movie) => movie.id === id);

    if (index !== -1) {
        database.splice(index, 1);
        await saveDatabase(database);
        return true;
    } else {
        return false;
    }
}

export const findAndModifyMovie = async (id:number, details:DetailsModel):Promise<MovieModel | undefined> => {
    const database = await loadDatabase();
    const movieIndex = database.findIndex(movie => movie.id === id);

    if (movieIndex !== -1) {
        database[movieIndex].details = details;
        await saveDatabase(database);
    }
    return database[movieIndex];
};