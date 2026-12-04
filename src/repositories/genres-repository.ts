import {GenreModel} from "../models/genre-model";

const database = [{
    id: 1, 
    name: "Ação"
}];

export const findAllGenres = async (): Promise<GenreModel[]> => {
    return database;
};


